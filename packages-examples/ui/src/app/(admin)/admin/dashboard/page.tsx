import { Container } from "@adminsys/ui/components/shared/container";
import { Typography } from "@adminsys/ui/components/shared/typography";

export default function Page() {
  return (
    <Container
      className="mx-auto flex w-full flex-col gap-4 px-4 py-6 [grid-area:main] md:px-6 md:pt-8 xl:px-8 xl:pt-14"
      size="2xl"
    >
      <Typography.H1 className="text-start">Dashboard</Typography.H1>
      <Typography.Lead>Dashboard Page.</Typography.Lead>
    </Container>
  );
}
