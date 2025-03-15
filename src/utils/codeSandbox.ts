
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
            
            return content;
          })
          .join("\n");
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
    // Handling simple SELECT queries
    if (code.toLowerCase().includes("select") && !code.includes("syntax_error")) {
      // Sample data for demo purposes
      const mockResults = [
        { id: 1, name: "John Doe", email: "john@example.com" },
        { id: 2, name: "Jane Smith", email: "jane@example.com" },
        { id: 3, name: "Bob Johnson", email: "bob@example.com" },
      ];
      
      // Return formatted JSON results
      return { 
        output: JSON.stringify(mockResults, null, 2), 
        error: false 
      };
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
