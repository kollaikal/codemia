
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Key, Link2 } from "lucide-react";

interface Column {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
  reference?: string;
  nullable?: boolean;
}

interface TableSchema {
  name: string;
  description: string;
  columns: Column[];
}

interface DatabaseSchema {
  name: string;
  tables: TableSchema[];
}

// Mock database schemas
const databaseSchemas: DatabaseSchema[] = [
  {
    name: "Employee Management",
    tables: [
      {
        name: "employees",
        description: "Stores employee information",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "name", type: "VARCHAR(100)", nullable: false },
          { name: "email", type: "VARCHAR(100)", nullable: false },
          { name: "department_id", type: "INTEGER", isForeign: true, reference: "departments.id" },
          { name: "salary", type: "DECIMAL(10,2)" },
          { name: "hire_date", type: "DATE" }
        ]
      },
      {
        name: "departments",
        description: "Stores department information",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "name", type: "VARCHAR(50)", nullable: false },
          { name: "location", type: "VARCHAR(100)" },
          { name: "manager_id", type: "INTEGER", isForeign: true, reference: "employees.id" }
        ]
      }
    ]
  },
  {
    name: "E-commerce",
    tables: [
      {
        name: "products",
        description: "Product catalog",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "name", type: "VARCHAR(200)", nullable: false },
          { name: "description", type: "TEXT" },
          { name: "price", type: "DECIMAL(10,2)", nullable: false },
          { name: "category_id", type: "INTEGER", isForeign: true, reference: "categories.id" },
          { name: "stock", type: "INTEGER", nullable: false }
        ]
      },
      {
        name: "categories",
        description: "Product categories",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "name", type: "VARCHAR(100)", nullable: false },
          { name: "parent_id", type: "INTEGER", isForeign: true, reference: "categories.id" }
        ]
      },
      {
        name: "orders",
        description: "Customer orders",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "customer_id", type: "INTEGER", isForeign: true, reference: "customers.id", nullable: false },
          { name: "order_date", type: "DATETIME", nullable: false },
          { name: "status", type: "VARCHAR(20)", nullable: false },
          { name: "total", type: "DECIMAL(10,2)", nullable: false }
        ]
      }
    ]
  },
  {
    name: "School",
    tables: [
      {
        name: "students",
        description: "Student information",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "email", type: "VARCHAR(100)" },
          { name: "date_of_birth", type: "DATE" },
          { name: "class_id", type: "INTEGER", isForeign: true, reference: "classes.id" }
        ]
      },
      {
        name: "classes",
        description: "Class information",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "name", type: "VARCHAR(50)", nullable: false },
          { name: "teacher_id", type: "INTEGER", isForeign: true, reference: "teachers.id" },
          { name: "room", type: "VARCHAR(20)" }
        ]
      },
      {
        name: "teachers",
        description: "Teacher information",
        columns: [
          { name: "id", type: "INTEGER", isPrimary: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "subject", type: "VARCHAR(50)" },
          { name: "email", type: "VARCHAR(100)" }
        ]
      }
    ]
  }
];

const SQLSchema = () => {
  const [selectedSchema, setSelectedSchema] = useState(databaseSchemas[0].name);

  const currentSchema = databaseSchemas.find(schema => schema.name === selectedSchema) || databaseSchemas[0];

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Database size={18} />
          Database Schemas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={selectedSchema} onValueChange={setSelectedSchema} className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            {databaseSchemas.map(schema => (
              <TabsTrigger key={schema.name} value={schema.name}>
                {schema.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {databaseSchemas.map(schema => (
            <TabsContent key={schema.name} value={schema.name} className="space-y-4">
              {schema.tables.map(table => (
                <div key={table.name} className="border rounded-md">
                  <div className="bg-muted p-3 border-b">
                    <h3 className="font-medium">{table.name}</h3>
                    <p className="text-sm text-muted-foreground">{table.description}</p>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[180px]">Column</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Constraints</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {table.columns.map(column => (
                        <TableRow key={column.name}>
                          <TableCell className="font-mono text-sm">
                            {column.name}
                            {column.isPrimary && <Key className="inline ml-1" size={12} />}
                            {column.isForeign && <Link2 className="inline ml-1" size={12} />}
                          </TableCell>
                          <TableCell className="font-mono text-sm">{column.type}</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {column.isPrimary && <Badge variant="outline">PRIMARY KEY</Badge>}
                              {column.isForeign && (
                                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950">
                                  FK → {column.reference}
                                </Badge>
                              )}
                              {column.nullable === false && <Badge variant="outline">NOT NULL</Badge>}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SQLSchema;
