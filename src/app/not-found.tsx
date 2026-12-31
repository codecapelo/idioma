import Link from "next/link";
import { Mascot } from "@/components/mascot";

export default function NotFound() {
  return (
    <main className="notice">
      <Mascot mood="sad" size={150} />
      <h1>Esta página não existe</h1>
      <p>O endereço pode estar errado, ou a lição mudou de nome.</p>
      <Link className="button" href="/">
        Ver as lições
      </Link>
    </main>
  );
}
