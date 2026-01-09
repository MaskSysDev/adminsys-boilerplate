import { Container } from "@adminsys/ui/components/shared/container";
import { Typography } from "@adminsys/ui/components/shared/typography";

export default function Page() {
  return (
    <Container
      className="flex flex-col gap-4 px-4 pt-8 md:mx-auto md:px-6"
      size="2xl"
    >
      <Typography.H1 className="text-start">Submenu 01</Typography.H1>
      <Typography.Lead>Submenu 01 Page.</Typography.Lead>
    </Container>
  );
}
