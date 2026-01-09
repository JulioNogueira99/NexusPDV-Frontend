import { Button } from "@/components/ui/button";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import data from "./data.json";
import { UserRoundPlus } from "lucide-react";

export default function ClientsPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="mb-4">
        <Button variant="outline">
          Register <UserRoundPlus />{" "}
        </Button>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
