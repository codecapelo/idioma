import { Home } from "@/components/home";
import { accountsEnabled } from "@/lib/server/auth";

export default function Page() {
  return <Home accounts={accountsEnabled} />;
}
