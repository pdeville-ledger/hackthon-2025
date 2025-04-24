import { CodeIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";

interface Props {
  functionCode: string;
  contractAddress: string;
}
const FunctionCode = ({ functionCode, contractAddress }: Props) => {
  return (
    <div className="mt-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="link" className="w-full rounded-full">
            View function code <CodeIcon className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-background text-foreground">
          <DialogHeader>
            <DialogTitle>Function code</DialogTitle>
            <Button variant="link" asChild>
              <a
                href={`https://etherscan.io/address/${contractAddress}#code`}
                target="_blank"
                rel="noopener noreferrer"
              >
                https://etherscan.io
              </a>
            </Button>
          </DialogHeader>
          <pre className="overflow-auto rounded-md bg-muted p-2 text-sm text-muted-foreground">
            {functionCode}
          </pre>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FunctionCode;
