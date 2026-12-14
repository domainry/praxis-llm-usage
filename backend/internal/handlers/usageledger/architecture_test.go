package usageledger

import (
	"go/ast"
	"go/parser"
	"go/token"
	"io/fs"
	"strconv"
	"strings"
	"testing"
)

func TestHandlerBoundaryUsesActionSpecificTypedCapabilities(t *testing.T) {
	files, err := parser.ParseDir(token.NewFileSet(), ".", func(info fs.FileInfo) bool {
		return strings.HasSuffix(info.Name(), ".go") && !strings.HasSuffix(info.Name(), "_test.go")
	}, 0)
	if err != nil {
		t.Fatal(err)
	}
	packageNode := files["usageledger"]
	if packageNode == nil {
		t.Fatal("usageledger handler package not found")
	}
	requiredFunctions := map[string]bool{
		"Admit": false, "Settle": false, "ObserveExternalAgent": false, "CreatePolicy": false, "UpdatePolicy": false, "AdjustCredits": false,
	}
	requiredCapabilities := map[string]bool{
		"AdmitCapabilities": false, "SettleCapabilities": false, "ObserveExternalAgentCapabilities": false, "CreatePolicyCapabilities": false,
		"UpdatePolicyCapabilities": false, "AdjustCreditsCapabilities": false,
	}
	for _, file := range packageNode.Files {
		for _, importNode := range file.Imports {
			path, err := strconv.Unquote(importNode.Path.Value)
			if err != nil {
				t.Fatal(err)
			}
			if path == "database/sql" || path == "net/http" || strings.Contains(path, "domainry-orm") || strings.Contains(path, "/runtimebindings/") {
				t.Fatalf("handler imports infrastructure package %q", path)
			}
		}
		for _, declaration := range file.Decls {
			switch node := declaration.(type) {
			case *ast.FuncDecl:
				if node.Recv == nil {
					if _, required := requiredFunctions[node.Name.Name]; required {
						requiredFunctions[node.Name.Name] = true
					}
				}
			case *ast.GenDecl:
				for _, specification := range node.Specs {
					typeSpecification, ok := specification.(*ast.TypeSpec)
					if !ok {
						continue
					}
					switch typeSpecification.Name.Name {
					case "Service", "Manager", "Repository", "Transaction", "TransactionManager":
						t.Fatalf("handler declares generic %s object", typeSpecification.Name.Name)
					}
					if _, required := requiredCapabilities[typeSpecification.Name.Name]; required {
						if _, ok := typeSpecification.Type.(*ast.InterfaceType); !ok {
							t.Fatalf("%s is not a capability interface", typeSpecification.Name.Name)
						}
						requiredCapabilities[typeSpecification.Name.Name] = true
					}
				}
			}
		}
	}
	for name, found := range requiredFunctions {
		if !found {
			t.Fatalf("missing function-oriented handler %s", name)
		}
	}
	for name, found := range requiredCapabilities {
		if !found {
			t.Fatalf("missing action-specific capability %s", name)
		}
	}
}
