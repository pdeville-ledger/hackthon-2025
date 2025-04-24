import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { ScrollArea } from "~/components/ui/scroll-area";

interface Props {
  functionCode: string;
}
const FunctionCode = ({ functionCode }: Props) => {
  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary" className="w-full rounded-full">
            View function code
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-background text-foreground">
          <DialogHeader>
            <DialogTitle>Edit</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-full">
            <pre className="overflow-x-auto rounded-md bg-muted p-2 text-sm text-muted-foreground">
              {functionCode}
            </pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FunctionCode;
