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
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary" className="w-full rounded-full">
            View function code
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
                https://etherscan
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
