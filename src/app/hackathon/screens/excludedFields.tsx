import { SearchIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";

interface Props {
  excludedFields: string[];
}

const ExcludedFields = ({ excludedFields }: Props) => {
  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="link"
            className="w-full rounded-full text-opacity-80"
          >
            Excluded Fields
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluded Fields</DialogTitle>
          </DialogHeader>
          <div>
            {excludedFields.map((field) => (
              <div key={field}>{field}</div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ExcludedFields;
