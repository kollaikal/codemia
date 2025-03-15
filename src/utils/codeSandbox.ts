
export const createSandbox = () => {
  return {
    runPython: (code: string): Promise<{ output: string; error: boolean }> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          try {
            let output = "";
            const lines = code.split("\n");
            
            for (const line of lines) {
              if (line.trim().startsWith("print(")) {
                const match = line.match(/print\((.*)\)/);
                if (match && match[1]) {
                  let content = match[1].trim();
                  
                  if ((content.startsWith('"') && content.endsWith('"')) || 
                      (content.startsWith("'") && content.endsWith("'"))) {
                    output += content.substring(1, content.length - 1) + "\n";
                  } 
                  else if (!isNaN(Number(content))) {
                    output += content + "\n";
                  }
                  else if (content.includes("+") || content.includes("-") || 
                           content.includes("*") || content.includes("/")) {
                    try {
                      const result = eval(content);
                      output += result + "\n";
                    } catch (e) {
                      output += "Error evaluating expression\n";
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
            
            resolve({ output, error: false });
          } catch (error) {
            resolve({ 
              output: `Error executing Python code: ${error instanceof Error ? error.message : String(error)}`, 
              error: true 
            });
          }
        }, 500);
      });
    },
    
    runSQL: (query: string): Promise<{ output: string; error: boolean }> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          try {
            let output = "";
            const normalizedQuery = query.toLowerCase().trim();
            
            if (normalizedQuery.startsWith("select")) {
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
              } else {
                output = "[Query executed - no results to display]";
              }
            } 
            else if (normalizedQuery.startsWith("insert")) {
              output = "1 row(s) affected.";
            }
            else if (normalizedQuery.startsWith("update")) {
              output = "2 row(s) affected.";
            }
            else if (normalizedQuery.startsWith("delete")) {
              output = "1 row(s) affected.";
            }
            else if (normalizedQuery.includes("create table")) {
              output = "Table created successfully.";
            }
            else if (normalizedQuery.includes("drop table") || 
                    normalizedQuery.includes("drop database") ||
                    normalizedQuery.includes("truncate table")) {
              resolve({ 
                output: "Error: Operation not permitted in practice environment",
                error: true
              });
              return;
            }
            else {
              output = "Query executed successfully.";
            }
            
            resolve({ output, error: false });
          } catch (error) {
            resolve({ 
              output: `Error executing SQL query: ${error instanceof Error ? error.message : String(error)}`, 
              error: true 
            });
          }
        }, 500);
      });
    }
  };
};
