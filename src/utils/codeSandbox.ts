
// This utility handles code execution in a sandboxed environment

export interface SandboxResult {
  output: string;
  error: boolean;
  errorType?: "runtime" | "syntax" | "type" | "general" | "sql";
}

export interface Sandbox {
  runPython: (code: string) => Promise<SandboxResult>;
  runSQL: (query: string) => Promise<SandboxResult>;
}

export const createSandbox = (): Sandbox => {
  return {
    runPython: (code: string): Promise<SandboxResult> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          try {
            let output = "";
            let error = false;
            let errorType: "runtime" | "syntax" | "type" | "general" = "general";
            const lines = code.split("\n");
            
            // Check for syntax errors
            try {
              // Very basic syntax checking
              let openBrackets = 0;
              let openParens = 0;
              let openBraces = 0;
              
              for (const line of lines) {
                openBrackets += (line.match(/\[/g) || []).length - (line.match(/\]/g) || []).length;
                openParens += (line.match(/\(/g) || []).length - (line.match(/\)/g) || []).length;
                openBraces += (line.match(/{/g) || []).length - (line.match(/}/g) || []).length;
                
                if (line.includes("print(") && !line.includes(")")) {
                  throw new Error("Syntax error: unclosed parenthesis in print statement");
                }
              }
              
              if (openBrackets !== 0 || openParens !== 0 || openBraces !== 0) {
                throw new Error("Syntax error: mismatched brackets, parentheses, or braces");
              }
            } catch (syntaxError) {
              error = true;
              errorType = "syntax";
              output = syntaxError instanceof Error ? syntaxError.message : String(syntaxError);
              resolve({ output, error, errorType });
              return;
            }
            
            // Basic type checking
            const variables: Record<string, string> = {};
            
            for (const line of lines) {
              const assignmentMatch = line.trim().match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
              if (assignmentMatch) {
                const varName = assignmentMatch[1];
                const value = assignmentMatch[2].trim();
                
                if (value.startsWith('"') || value.startsWith("'")) {
                  variables[varName] = "string";
                } else if (!isNaN(Number(value))) {
                  variables[varName] = "number";
                } else if (value === "True" || value === "False") {
                  variables[varName] = "boolean";
                } else if (value.startsWith("[")) {
                  variables[varName] = "list";
                } else if (value.startsWith("{")) {
                  variables[varName] = "dict";
                }
              }
            }
            
            // Execute the code
            for (const line of lines) {
              if (line.trim().startsWith("print(")) {
                const match = line.match(/print\((.*)\)/);
                if (match && match[1]) {
                  let content = match[1].trim();
                  
                  // Type checking in print statements
                  if (variables[content]) {
                    if (variables[content] === "string") {
                      output += "[String variable output]\n";
                    } else if (variables[content] === "number") {
                      output += "[Number variable output]\n";
                    } else if (variables[content] === "list") {
                      output += "[List variable output]\n";
                    } else if (variables[content] === "dict") {
                      output += "[Dictionary variable output]\n";
                    } else {
                      output += "[Variable output]\n";
                    }
                  } 
                  else if ((content.startsWith('"') && content.endsWith('"')) || 
                      (content.startsWith("'") && content.endsWith("'"))) {
                    output += content.substring(1, content.length - 1) + "\n";
                  } 
                  else if (!isNaN(Number(content))) {
                    output += content + "\n";
                  }
                  else if (content.includes("+") || content.includes("-") || 
                           content.includes("*") || content.includes("/")) {
                    try {
                      // Check for type errors in expressions
                      if (content.includes("'") && (content.includes("+") || content.includes("-") || 
                          content.includes("*") || content.includes("/"))) {
                        if (content.includes("+")) {
                          // String concatenation is allowed
                          const parts = content.split("+").map(p => p.trim());
                          let allStrings = true;
                          for (const part of parts) {
                            if (!(part.startsWith("'") || part.startsWith('"'))) {
                              allStrings = false;
                            }
                          }
                          
                          if (!allStrings) {
                            error = true;
                            errorType = "type";
                            output = "Cannot perform arithmetic operations between string and non-string";
                            break;
                          }
                        } else {
                          error = true;
                          errorType = "type";
                          output = "Cannot perform arithmetic operations on strings";
                          break;
                        }
                      }
                      
                      const result = eval(content);
                      output += result + "\n";
                    } catch (e) {
                      error = true;
                      errorType = "runtime";
                      output = "Error evaluating expression: " + (e instanceof Error ? e.message : String(e));
                      break;
                    }
                  } else {
                    output += "[Variable or expression output]\n";
                  }
                }
              }
              else if (line.includes("def ") || line.includes("class ") || 
                       line.trim().startsWith("if ") || line.trim().startsWith("for ") || 
                       line.trim().startsWith("while ")) {
                if (output.indexOf("[Code structure detected]") === -1) {
                  output += "[Code structure detected]\n";
                }
              }
            }

            if (output.trim() === "") {
              output = "[No output]";
            }
            
            resolve({ output, error, errorType });
          } catch (error) {
            resolve({ 
              output: `Error executing Python code: ${error instanceof Error ? error.message : String(error)}`, 
              error: true,
              errorType: "runtime"
            });
          }
        }, 500);
      });
    },
    
    runSQL: (query: string): Promise<SandboxResult> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          try {
            let output = "";
            let error = false;
            let errorType: "runtime" | "syntax" | "type" | "general" = "general";
            
            // Basic SQL syntax validation
            const normalizedQuery = query.toLowerCase().trim();
            
            // Check for unclosed quotes
            const singleQuotes = (query.match(/'/g) || []).length;
            const doubleQuotes = (query.match(/"/g) || []).length;
            
            if (singleQuotes % 2 !== 0) {
              error = true;
              errorType = "syntax";
              output = "Syntax error: Unclosed single quote";
              resolve({ output, error, errorType });
              return;
            }
            
            if (doubleQuotes % 2 !== 0) {
              error = true;
              errorType = "syntax";
              output = "Syntax error: Unclosed double quote";
              resolve({ output, error, errorType });
              return;
            }
            
            // Check for basic SQL syntax
            if (normalizedQuery.startsWith("select")) {
              if (!normalizedQuery.includes("from")) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: SELECT statement must include FROM clause";
                resolve({ output, error, errorType });
                return;
              }
              
              if (normalizedQuery.includes("from employees")) {
                output = `
ID  | NAME      | POSITION      | SALARY
-----------------------------------------
1   | John Doe  | Developer     | 75000
2   | Jane Smith| Designer      | 65000
3   | Bob Jones | Manager       | 85000
4   | Alice Wu  | Data Analyst  | 70000
5   | Sam Lee   | Developer     | 72000
                `;
              } else if (normalizedQuery.includes("from departments")) {
                output = `
ID  | NAME          | LOCATION
-----------------------------------------
1   | Engineering   | Floor 3
2   | Design        | Floor 2
3   | Marketing     | Floor 1
4   | HR            | Floor 1
                `;
              } else if (normalizedQuery.includes("where") && !normalizedQuery.includes("=") && 
                        !normalizedQuery.includes(">") && !normalizedQuery.includes("<") &&
                        !normalizedQuery.includes("like") && !normalizedQuery.includes("in")) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: WHERE clause must include a condition";
              } else {
                output = "[Query executed - no results to display]";
              }
            } 
            else if (normalizedQuery.startsWith("insert")) {
              if (!normalizedQuery.includes("into") || !normalizedQuery.includes("values")) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: INSERT statement must include INTO and VALUES clauses";
              } else {
                output = "1 row(s) affected.";
              }
            }
            else if (normalizedQuery.startsWith("update")) {
              if (!normalizedQuery.includes("set")) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: UPDATE statement must include SET clause";
              } else {
                output = "2 row(s) affected.";
              }
            }
            else if (normalizedQuery.startsWith("delete")) {
              if (!normalizedQuery.includes("from")) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: DELETE statement must include FROM clause";
              } else {
                output = "1 row(s) affected.";
              }
            }
            else if (normalizedQuery.includes("create table")) {
              if (!normalizedQuery.includes("(") || !normalizedQuery.includes(")")) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: CREATE TABLE statement must define columns in parentheses";
              } else {
                output = "Table created successfully.";
              }
            }
            else if (normalizedQuery.includes("drop table") || 
                    normalizedQuery.includes("drop database") ||
                    normalizedQuery.includes("truncate table")) {
              error = true;
              errorType = "runtime";
              output = "Error: Operation not permitted in practice environment";
            }
            else if (normalizedQuery.trim() === "") {
              output = "[No query provided]";
            }
            else {
              // Check if it's a valid SQL statement
              const validPrefixes = ["select", "insert", "update", "delete", "create", "alter", "drop"];
              const hasValidPrefix = validPrefixes.some(prefix => normalizedQuery.startsWith(prefix));
              
              if (!hasValidPrefix) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: Invalid SQL statement. SQL statements should begin with SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, or DROP.";
              } else {
                output = "Query executed successfully.";
              }
            }
            
            resolve({ output, error, errorType });
          } catch (error) {
            resolve({ 
              output: `Error executing SQL query: ${error instanceof Error ? error.message : String(error)}`, 
              error: true,
              errorType: "runtime" 
            });
          }
        }, 500);
      });
    }
  };
};
