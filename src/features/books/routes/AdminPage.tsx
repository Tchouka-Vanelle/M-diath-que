// Page chargée à la demande et réservée aux administrateurs pour créer une entrée au catalogue.
import { useState } from "react";
import { useNavigate } from "react-router";
import { Panel } from "@/shared/ui/Panel";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { BookForm } from "../components/BookForm";
export default function AdminPage() {
  const navigate = useNavigate(); const [open, setOpen] = useState(false);
  return <Panel title="Administration"><Button onClick={() => setOpen(true)}>Nouveau livre</Button><Dialog open={open} onOpenChange={setOpen} title="Nouveau livre"><BookForm onCreated={(book) => { setOpen(false); navigate(`/catalogue/${book.id}`); }} /></Dialog></Panel>;
}
