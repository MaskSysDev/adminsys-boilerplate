import { SimpleTooltip } from "@adminsys/ui/components/shared/tooltip/simple-tooltip";
import { Button } from "@adminsys/ui/components/ui/button";

export default function SimpleTooltipDemo() {
  return (
    <SimpleTooltip content="Button Tooltip">
      <Button className="cursor-pointer" variant="secondary">
        Hover
      </Button>
    </SimpleTooltip>
  );
}
