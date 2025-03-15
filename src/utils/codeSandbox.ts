
interface CodeResult {
  output: string;
  error: boolean;
}

// Function to simulate running Python code 
export const runPythonCode = async (code: string): Promise<CodeResult> => {
  console.log("Running Python code:", code);
  
  // This is a simple simulation - in a real app, you would
  // send the code to a server to execute it
  try {
    // Simulate executing Python code
    if (code.includes("print(") && !code.includes("syntax_error")) {
      // Extract what's being printed
      let output = "";
      const printMatches = code.match(/print\((.*?)\)/g);
      
      if (printMatches) {
        output = printMatches
          .map(match => {
            // Extract the content inside print()
            const content = match.substring(6, match.length - 1);
            
            // Handle basic string literals
            if (content.startsWith("'") && content.endsWith("'")) {
              return content.substring(1, content.length - 1);
            }
            if (content.startsWith('"') && content.endsWith('"')) {
              return content.substring(1, content.length - 1);
            }
            
            // Handle basic expressions
            if (content.includes("+")) {
              const parts = content.split("+").map(p => p.trim());
              if (parts.every(p => !isNaN(Number(p)))) {
                return parts.reduce((sum, num) => sum + Number(num), 0).toString();
              }
              // String concatenation
              return parts
                .map(p => {
                  if (p.startsWith("'") && p.endsWith("'")) {
                    return p.substring(1, p.length - 1);
                  }
                  if (p.startsWith('"') && p.endsWith('"')) {
                    return p.substring(1, p.length - 1);
                  }
                  return p;
                })
                .join("");
            }
            
            // Handle list comprehensions
            if (content.includes("[") && content.includes("for") && content.includes("in")) {
              return "[List comprehension result]";
            }
            
            // Handle pandas operations
            if (content.includes("pd.") || content.includes("pandas")) {
              return "[Pandas dataframe output]";
            }
            
            // Handle numpy operations
            if (content.includes("np.") || content.includes("numpy")) {
              return "[NumPy array output]";
            }
            
            return content;
          })
          .join("\n");
      }
      
      // Handle dictionary definitions
      if (code.includes("{") && code.includes(":") && code.includes("}")) {
        output += "\n[Dictionary created]";
      }
      
      // Handle class definitions
      if (code.includes("class ") && code.includes(":")) {
        output += "\n[Class defined]";
      }
      
      // Handle function definitions
      if (code.includes("def ") && code.includes(":")) {
        output += "\n[Function defined]";
      }
      
      // Handle decorators
      if (code.includes("@")) {
        output += "\n[Decorator applied]";
      }
      
      // Handle imports
      if (code.includes("import ")) {
        const importMatches = code.match(/import\s+([a-zA-Z0-9_]+)/g);
        if (importMatches) {
          output += `\n[Modules imported: ${importMatches.map(m => m.replace("import ", "")).join(", ")}]`;
        }
      }
      
      return { output: output || "No output", error: false };
    }
    
    // Handle intentional errors for testing
    if (code.includes("syntax_error")) {
      return { output: "Syntax error: invalid syntax", error: true };
    }
    
    // Default output if no print statements found
    return { output: "[No output]", error: false };
  } catch (err) {
    return { 
      output: `Error: ${err instanceof Error ? err.message : String(err)}`, 
      error: true 
    };
  }
};

// Function to simulate running SQL queries
export const runSQLQuery = async (code: string): Promise<CodeResult> => {
  console.log("Running SQL query:", code);
  
  // This is a simple simulation - in a real app, you would
  // send the query to a server to execute it
  try {
    // Parse for specific SQL operations
    const sqlLower = code.toLowerCase();
    
    // Handling SELECT queries
    if (sqlLower.includes("select") && !code.includes("syntax_error")) {
      let output = "";
      
      // Sample data for different tables
      const tables = {
        users: [
          { id: 1, username: "john_doe", email: "john@example.com", created_at: "2023-01-15" },
          { id: 2, username: "jane_smith", email: "jane@example.com", created_at: "2023-02-20" },
          { id: 3, username: "bob_johnson", email: "bob@example.com", created_at: "2023-03-10" },
        ],
        products: [
          { id: 1, name: "Laptop", price: 1200, category: "Electronics" },
          { id: 2, name: "Smartphone", price: 800, category: "Electronics" },
          { id: 3, name: "Desk Chair", price: 250, category: "Furniture" },
        ],
        orders: [
          { id: 1, user_id: 1, total: 1200, status: "Completed" },
          { id: 2, user_id: 2, total: 1050, status: "Processing" },
          { id: 3, user_id: 1, total: 250, status: "Completed" },
        ],
      };
      
      // Detect which table is being queried
      let tableData = null;
      
      if (sqlLower.includes("from users")) {
        tableData = tables.users;
        output = "Query result for users table:\n\n";
      } else if (sqlLower.includes("from products")) {
        tableData = tables.products;
        output = "Query result for products table:\n\n";
      } else if (sqlLower.includes("from orders")) {
        tableData = tables.orders;
        output = "Query result for orders table:\n\n";
      } else if (sqlLower.includes("join")) {
        output = "JOIN query detected:\n\n";
        // Simulate a JOIN result
        tableData = [
          { user_id: 1, username: "john_doe", order_id: 1, total: 1200, status: "Completed" },
          { user_id: 1, username: "john_doe", order_id: 3, total: 250, status: "Completed" },
          { user_id: 2, username: "jane_smith", order_id: 2, total: 1050, status: "Processing" },
        ];
      } else {
        // Generic table for other queries
        tableData = [
          { id: 1, name: "Sample 1", value: 100 },
          { id: 2, name: "Sample 2", value: 200 },
          { id: 3, name: "Sample 3", value: 300 },
        ];
        output = "Query result:\n\n";
      }
      
      // Check for aggregation functions
      if (sqlLower.includes("count(") || sqlLower.includes("sum(") || 
          sqlLower.includes("avg(") || sqlLower.includes("min(") || sqlLower.includes("max(")) {
        output += "Aggregation Result:\n";
        if (sqlLower.includes("count(")) {
          output += "COUNT: 3\n";
        }
        if (sqlLower.includes("sum(")) {
          output += "SUM: 1550\n";
        }
        if (sqlLower.includes("avg(")) {
          output += "AVG: 516.67\n";
        }
        if (sqlLower.includes("min(")) {
          output += "MIN: 250\n";
        }
        if (sqlLower.includes("max(")) {
          output += "MAX: 1200\n";
        }
      } 
      // Check for GROUP BY
      else if (sqlLower.includes("group by")) {
        output += "Grouped Results:\n\n";
        if (sqlLower.includes("from users")) {
          output += "Category | Count\n";
          output += "-----------------\n";
          output += "Active   | 2\n";
          output += "Inactive | 1\n";
        } else if (sqlLower.includes("from products")) {
          output += "Category    | Count | Avg Price\n";
          output += "--------------------------------\n";
          output += "Electronics | 2     | 1000.00\n";
          output += "Furniture   | 1     | 250.00\n";
        } else {
          output += "Group 1 | 2 | 725.00\n";
          output += "Group 2 | 1 | 250.00\n";
        }
      }
      // Check for ORDER BY
      else if (sqlLower.includes("order by")) {
        output += "Ordered Results:\n\n";
        output += formatResultTable(tableData);
      }
      // Normal SELECT
      else {
        output += formatResultTable(tableData);
      }
      
      return { output, error: false };
    }
    
    // Handle other SQL statements
    if (sqlLower.includes("insert into")) {
      return { output: "1 row(s) inserted successfully.", error: false };
    }
    
    if (sqlLower.includes("update")) {
      const rowCount = Math.floor(Math.random() * 3) + 1;
      return { output: `${rowCount} row(s) updated successfully.`, error: false };
    }
    
    if (sqlLower.includes("delete from")) {
      const rowCount = Math.floor(Math.random() * 3) + 1;
      return { output: `${rowCount} row(s) deleted successfully.`, error: false };
    }
    
    if (sqlLower.includes("create table")) {
      return { output: "Table created successfully.", error: false };
    }
    
    if (sqlLower.includes("alter table")) {
      return { output: "Table altered successfully.", error: false };
    }
    
    if (sqlLower.includes("drop table")) {
      return { output: "Table dropped successfully.", error: false };
    }
    
    if (sqlLower.includes("create index")) {
      return { output: "Index created successfully.", error: false };
    }
    
    if (sqlLower.includes("create view")) {
      return { output: "View created successfully.", error: false };
    }
    
    if (sqlLower.includes("grant") || sqlLower.includes("revoke")) {
      return { output: "Permissions updated successfully.", error: false };
    }
    
    // Handle intentional errors for testing
    if (code.includes("syntax_error")) {
      return { 
        output: "Syntax error in SQL query: unexpected token", 
        error: true 
      };
    }
    
    // Default successful response
    return { 
      output: "Query executed successfully. No results to display.", 
      error: false 
    };
  } catch (err) {
    return { 
      output: `Error: ${err instanceof Error ? err.message : String(err)}`, 
      error: true 
    };
  }
};

// Helper function to format a table of results
function formatResultTable(data: any[]): string {
  if (!data || data.length === 0) {
    return "No results found.";
  }
  
  // Get all unique columns
  const columns = Array.from(
    new Set(data.flatMap(row => Object.keys(row)))
  );
  
  // Calculate column widths
  const columnWidths = columns.map(col => {
    const maxDataWidth = Math.max(
      ...data.map(row => String(row[col] || "").length)
    );
    return Math.max(col.length, maxDataWidth, 5);
  });
  
  // Create header row
  let table = columns.map((col, i) => 
    col.padEnd(columnWidths[i])
  ).join(" | ") + "\n";
  
  // Create separator row
  table += columns.map((_, i) => 
    "-".repeat(columnWidths[i])
  ).join("-+-") + "\n";
  
  // Create data rows
  data.forEach(row => {
    table += columns.map((col, i) => 
      String(row[col] || "").padEnd(columnWidths[i])
    ).join(" | ") + "\n";
  });
  
  return table;
}
