import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const ROWS = [
  { size: "XS", bust: 32, waist: 26, hip: 35, length: 42 },
  { size: "S", bust: 34, waist: 28, hip: 37, length: 42.5 },
  { size: "M", bust: 36, waist: 30, hip: 39, length: 43 },
  { size: "L", bust: 38, waist: 32, hip: 41, length: 43.5 },
  { size: "XL", bust: 40, waist: 34, hip: 43, length: 44 },
  { size: "XXL", bust: 42, waist: 36, hip: 45, length: 44.5 },
];

export function SizeGuide() {
  return (
    <Dialog>
      <DialogTrigger className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase underline underline-offset-4 transition-colors hover:text-foreground">
        Size Guide
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-none bg-card">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-light">Size Guide</DialogTitle>
          <DialogDescription>
            All measurements in inches, taken on the body. Our pieces are cut with a comfortable
            2-inch ease.
          </DialogDescription>
        </DialogHeader>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              {["Size", "Bust", "Waist", "Hip", "Length"].map((h) => (
                <th key={h} className="py-2.5 text-[0.6rem] tracking-[0.2em] uppercase">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.size} className="border-b border-border/60">
                <td className="py-2.5">{r.size}</td>
                <td className="py-2.5 text-muted-foreground">{r.bust}</td>
                <td className="py-2.5 text-muted-foreground">{r.waist}</td>
                <td className="py-2.5 text-muted-foreground">{r.hip}</td>
                <td className="py-2.5 text-muted-foreground">{r.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted-foreground">
          Between two sizes? Choose the larger for a relaxed drape.
        </p>
      </DialogContent>
    </Dialog>
  );
}
