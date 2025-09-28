import { RELEASE_DATE } from "@/src/lib/constants";
import { formatDate } from "@/src/lib/utils";

export function ReleaseBanner() {
  return (
    <div className="rounded-full border border-ember/60 bg-ember/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-ember">
      Public preview ships on {formatDate(RELEASE_DATE)} — join the list.
    </div>
  );
}
