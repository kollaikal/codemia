
// Sample database schema and data for SQL queries
const databases = {
  employees: {
    tables: {
      employees: {
        count: 10000,
        sample: [
          { id: 1, name: "John Doe", email: "john@example.com", department_id: 1, salary: 75000, hire_date: "2020-01-15" },
          { id: 2, name: "Jane Smith", email: "jane@example.com", department_id: 2, salary: 65000, hire_date: "2019-05-20" },
          { id: 3, name: "Bob Jones", email: "bob@example.com", department_id: 1, salary: 85000, hire_date: "2018-11-10" },
          { id: 4, name: "Alice Wu", email: "alice@example.com", department_id: 3, salary: 70000, hire_date: "2021-03-05" },
          { id: 5, name: "Sam Lee", email: "sam@example.com", department_id: 1, salary: 72000, hire_date: "2020-07-22" }
        ]
      },
      departments: {
        count: 100,
        sample: [
          { id: 1, name: "Engineering", location: "Floor 3", manager_id: 3 },
          { id: 2, name: "Design", location: "Floor 2", manager_id: 2 },
          { id: 3, name: "Marketing", location: "Floor 1", manager_id: 4 },
          { id: 4, name: "HR", location: "Floor 1", manager_id: null }
        ]
      }
    }
  },
  ecommerce: {
    tables: {
      products: {
        count: 10000,
        sample: [
          { id: 1, name: "Laptop Pro", description: "High-end laptop", price: 1299.99, category_id: 1, stock: 45 },
          { id: 2, name: "Smartphone X", description: "Latest smartphone", price: 899.99, category_id: 2, stock: 120 },
          { id: 3, name: "Bluetooth Headphones", description: "Wireless headphones", price: 199.99, category_id: 3, stock: 78 },
          { id: 4, name: "Smart Watch", description: "Fitness tracker", price: 249.99, category_id: 4, stock: 55 },
          { id: 5, name: "Tablet Mini", description: "Portable tablet", price: 399.99, category_id: 1, stock: 32 }
        ]
      },
      categories: {
        count: 50,
        sample: [
          { id: 1, name: "Computers", parent_id: null },
          { id: 2, name: "Phones", parent_id: null },
          { id: 3, name: "Audio", parent_id: null },
          { id: 4, name: "Wearables", parent_id: null }
        ]
      },
      orders: {
        count: 10000,
        sample: [
          { id: 1, customer_id: 1, order_date: "2023-01-15", status: "completed", total: 1499.98 },
          { id: 2, customer_id: 2, order_date: "2023-01-16", status: "processing", total: 899.99 },
          { id: 3, customer_id: 3, order_date: "2023-01-17", status: "completed", total: 449.98 },
          { id: 4, customer_id: 1, order_date: "2023-01-18", status: "shipped", total: 199.99 },
          { id: 5, customer_id: 4, order_date: "2023-01-19", status: "completed", total: 649.98 }
        ]
      },
      customers: {
        count: 5000,
        sample: [
          { id: 1, name: "Alex Johnson", email: "alex@example.com", address: "123 Main St", created_at: "2022-10-15" },
          { id: 2, name: "Maria Garcia", email: "maria@example.com", address: "456 Oak Ave", created_at: "2022-11-20" },
          { id: 3, name: "Wei Zhang", email: "wei@example.com", address: "789 Pine Rd", created_at: "2022-12-05" },
          { id: 4, name: "Sophia Patel", email: "sophia@example.com", address: "101 Elm Blvd", created_at: "2023-01-10" }
        ]
      }
    }
  },
  school: {
    tables: {
      students: {
        count: 10000,
        sample: [
          { id: 1, first_name: "Emma", last_name: "Davis", email: "emma@school.edu", date_of_birth: "2005-05-12", class_id: 1 },
          { id: 2, first_name: "Liam", last_name: "Wilson", email: "liam@school.edu", date_of_birth: "2005-08-23", class_id: 1 },
          { id: 3, first_name: "Olivia", last_name: "Martinez", email: "olivia@school.edu", date_of_birth: "2006-01-15", class_id: 2 },
          { id: 4, first_name: "Noah", last_name: "Anderson", email: "noah@school.edu", date_of_birth: "2006-03-07", class_id: 2 },
          { id: 5, first_name: "Ava", last_name: "Thomas", email: "ava@school.edu", date_of_birth: "2005-11-30", class_id: 3 }
        ]
      },
      classes: {
        count: 100,
        sample: [
          { id: 1, name: "Mathematics 101", teacher_id: 1, room: "A101" },
          { id: 2, name: "English Literature", teacher_id: 2, room: "B205" },
          { id: 3, name: "Computer Science", teacher_id: 3, room: "C310" },
          { id: 4, name: "Biology", teacher_id: 4, room: "D104" }
        ]
      },
      teachers: {
        count: 200,
        sample: [
          { id: 1, first_name: "Robert", last_name: "Brown", subject: "Mathematics", email: "robert@school.edu" },
          { id: 2, first_name: "Emily", last_name: "Johnson", subject: "English", email: "emily@school.edu" },
          { id: 3, first_name: "Michael", last_name: "Lee", subject: "Computer Science", email: "michael@school.edu" },
          { id: 4, first_name: "Sarah", last_name: "Garcia", subject: "Biology", email: "sarah@school.edu" }
        ]
      }
    }
  },
  banking: {
    tables: {
      accounts: {
        count: 10000,
        sample: [
          { id: 1, customer_id: 1, account_number: "ACC-10001", balance: 5250.75, account_type: "checking", opened_date: "2020-01-15" },
          { id: 2, customer_id: 1, account_number: "ACC-10002", balance: 12500.50, account_type: "savings", opened_date: "2020-01-15" },
          { id: 3, customer_id: 2, account_number: "ACC-10003", balance: 1500.00, account_type: "checking", opened_date: "2020-03-20" },
          { id: 4, customer_id: 3, account_number: "ACC-10004", balance: 35000.25, account_type: "savings", opened_date: "2019-12-05" },
          { id: 5, customer_id: 4, account_number: "ACC-10005", balance: 750.50, account_type: "checking", opened_date: "2021-02-10" }
        ]
      },
      customers: {
        count: 5000,
        sample: [
          { id: 1, first_name: "John", last_name: "Smith", email: "john@example.com", phone: "555-123-4567", address: "123 Main St" },
          { id: 2, first_name: "Mary", last_name: "Johnson", email: "mary@example.com", phone: "555-234-5678", address: "456 Oak Ave" },
          { id: 3, first_name: "James", last_name: "Williams", email: "james@example.com", phone: "555-345-6789", address: "789 Pine Rd" },
          { id: 4, first_name: "Patricia", last_name: "Brown", email: "patricia@example.com", phone: "555-456-7890", address: "101 Elm Blvd" }
        ]
      },
      transactions: {
        count: 10000,
        sample: [
          { id: 1, account_id: 1, amount: 500.00, transaction_type: "deposit", transaction_date: "2023-01-15 09:30:00" },
          { id: 2, account_id: 1, amount: -250.50, transaction_type: "withdrawal", transaction_date: "2023-01-16 14:45:00" },
          { id: 3, account_id: 2, amount: 1000.00, transaction_type: "deposit", transaction_date: "2023-01-17 11:15:00" },
          { id: 4, account_id: 3, amount: -125.75, transaction_type: "withdrawal", transaction_date: "2023-01-17 16:30:00" },
          { id: 5, account_id: 4, amount: 2500.00, transaction_type: "deposit", transaction_date: "2023-01-18 10:00:00" }
        ]
      }
    }
  },
  healthcare: {
    tables: {
      patients: {
        count: 10000,
        sample: [
          { id: 1, first_name: "James", last_name: "Wilson", date_of_birth: "1985-03-15", gender: "M", contact_number: "555-123-4567" },
          { id: 2, first_name: "Emma", last_name: "Davis", date_of_birth: "1992-07-22", gender: "F", contact_number: "555-234-5678" },
          { id: 3, first_name: "Michael", last_name: "Johnson", date_of_birth: "1978-11-30", gender: "M", contact_number: "555-345-6789" },
          { id: 4, first_name: "Sophia", last_name: "Martinez", date_of_birth: "1990-05-12", gender: "F", contact_number: "555-456-7890" },
          { id: 5, first_name: "William", last_name: "Taylor", date_of_birth: "1982-09-18", gender: "M", contact_number: "555-567-8901" }
        ]
      },
      doctors: {
        count: 500,
        sample: [
          { id: 1, first_name: "Robert", last_name: "Brown", specialization: "Cardiology", years_experience: 15 },
          { id: 2, first_name: "Jennifer", last_name: "Smith", specialization: "Pediatrics", years_experience: 8 },
          { id: 3, first_name: "David", last_name: "Garcia", specialization: "Neurology", years_experience: 12 },
          { id: 4, first_name: "Sarah", last_name: "Anderson", specialization: "Orthopedics", years_experience: 10 }
        ]
      },
      appointments: {
        count: 10000,
        sample: [
          { id: 1, patient_id: 1, doctor_id: 3, appointment_date: "2023-01-15 09:30:00", reason: "Headache", status: "completed" },
          { id: 2, patient_id: 2, doctor_id: 2, appointment_date: "2023-01-16 10:00:00", reason: "Annual checkup", status: "completed" },
          { id: 3, patient_id: 3, doctor_id: 1, appointment_date: "2023-01-17 14:30:00", reason: "Chest pain", status: "completed" },
          { id: 4, patient_id: 4, doctor_id: 4, appointment_date: "2023-01-18 11:15:00", reason: "Joint pain", status: "scheduled" },
          { id: 5, patient_id: 5, doctor_id: 2, appointment_date: "2023-01-19 15:45:00", reason: "Fever", status: "scheduled" }
        ]
      },
      prescriptions: {
        count: 8000,
        sample: [
          { id: 1, patient_id: 1, doctor_id: 3, medication: "Ibuprofen", dosage: "200mg", frequency: "Twice daily", prescribed_date: "2023-01-15" },
          { id: 2, patient_id: 3, doctor_id: 1, medication: "Lisinopril", dosage: "10mg", frequency: "Once daily", prescribed_date: "2023-01-17" },
          { id: 3, patient_id: 2, doctor_id: 2, medication: "Amoxicillin", dosage: "500mg", frequency: "Three times daily", prescribed_date: "2023-01-16" },
          { id: 4, patient_id: 5, doctor_id: 2, medication: "Acetaminophen", dosage: "500mg", frequency: "As needed", prescribed_date: "2023-01-19" }
        ]
      }
    }
  }
} as const;

// Define types for our database structure
interface TableData {
  count: number;
  sample: Record<string, any>[];
}

interface DatabaseTables {
  [tableName: string]: TableData;
}

interface DatabaseStructure {
  tables: DatabaseTables;
}

type Databases = {
  [dbName: string]: DatabaseStructure;
}

// Parse SQL query to determine which tables it's trying to access
const parseQuery = (query: string) => {
  const normalizedQuery = query.toLowerCase().trim();
  
  for (const [dbName, db] of Object.entries(databases)) {
    for (const tableName of Object.keys(db.tables)) {
      if (normalizedQuery.includes(`from ${tableName}`) || 
          normalizedQuery.includes(`join ${tableName}`)) {
        return { database: dbName, table: tableName };
      }
    }
  }
  
  return { database: null, table: null };
};

// Function to create a formatted table output from query result
const formatTableResult = (columns: string[], rows: any[]) => {
  if (rows.length === 0) return "No results found.";
  
  // Format header
  const header = columns.join(" | ");
  const separator = columns.map(col => "-".repeat(col.length)).join("-|-");
  
  // Format rows
  const formattedRows = rows.map(row => {
    return columns.map(col => String(row[col.toLowerCase()] || "NULL")).join(" | ");
  });
  
  // Combine everything
  return [header, separator, ...formattedRows].join("\n");
};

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
            const normalizedQuery = query.toLowerCase().trim();
            const { database, table } = parseQuery(query);
            
            if (normalizedQuery.startsWith("select")) {
              if (database && table) {
                // Type assertion to help TypeScript understand the structure
                const db = databases[database as keyof typeof databases];
                const tableData = db.tables[table as keyof typeof db.tables];
                
                // Get columns from the first sample record
                const sampleRecord = tableData.sample[0];
                const columns = Object.keys(sampleRecord).map(col => col.charAt(0).toUpperCase() + col.slice(1));
                
                // Create a formatted table response
                const output = formatTableResult(columns, tableData.sample);
                
                // Add information about row count
                const resultInfo = `\n\n[Query returned ${tableData.sample.length} rows out of ${tableData.count} total records]`;
                
                resolve({ output: output + resultInfo, error: false });
              } else {
                resolve({ output: "Table not found in any available database.", error: false });
              }
            } 
            else if (normalizedQuery.startsWith("insert")) {
              resolve({ output: "1 row(s) affected.", error: false });
            }
            else if (normalizedQuery.startsWith("update")) {
              resolve({ output: "2 row(s) affected.", error: false });
            }
            else if (normalizedQuery.startsWith("delete")) {
              resolve({ output: "1 row(s) affected.", error: false });
            }
            else if (normalizedQuery.includes("create table")) {
              resolve({ output: "Table created successfully.", error: false });
            }
            else if (normalizedQuery.includes("drop table") || 
                    normalizedQuery.includes("drop database") ||
                    normalizedQuery.includes("truncate table")) {
              resolve({ 
                output: "Error: Operation not permitted in practice environment",
                error: true
              });
            }
            else {
              resolve({ output: "Query executed successfully.", error: false });
            }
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
