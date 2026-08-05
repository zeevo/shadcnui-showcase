import type * as React from "react";

export type AnyComponent = React.ComponentType<any>;

/** Looks up a component by its shadcn export name (e.g. "Button", "CardHeader"). */
export type Get = (name: string) => AnyComponent | undefined;

export type Entry = {
  /** Stable key for the card. */
  id: string;
  /** Heading shown on the card. */
  title: string;
  /** Export names that must all be present for this card to render. */
  requires: string[];
  /** "row" wraps variations inline, "stack" stacks labelled axes. Defaults to "row". */
  layout?: "row" | "stack";
  render: (get: Get) => React.ReactNode;
};

/** A labelled group of variations, used by cards with more than one axis. */
function Axis({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <span className="font-mono text-[0.6875rem] tracking-wider text-muted-foreground/70 uppercase">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

const BUTTON_VARIANTS = ["default", "secondary", "outline", "ghost", "destructive", "link"];
const BADGE_VARIANTS = ["default", "secondary", "destructive", "outline", "ghost", "link"];

export const REGISTRY: Entry[] = [
  // ----- Controls -----
  {
    id: "button",
    title: "Button",
    requires: ["Button"],
    layout: "stack",
    render: (get) => {
      const Button = get("Button")!;
      return (
        <>
          <Axis label="variant">
            {BUTTON_VARIANTS.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </Axis>
          <Axis label="size">
            {["xs", "sm", "default", "lg"].map((size) => (
              <Button key={size} size={size} variant="outline">
                {size}
              </Button>
            ))}
          </Axis>
          <Axis label="icon size">
            {["icon-xs", "icon-sm", "icon", "icon-lg"].map((size) => (
              <Button key={size} size={size} variant="outline" aria-label={size}>
                +
              </Button>
            ))}
          </Axis>
          <Axis label="state">
            <Button disabled>disabled</Button>
            <Button variant="outline" disabled>
              disabled
            </Button>
          </Axis>
        </>
      );
    },
  },
  {
    id: "button-group",
    title: "Button Group",
    requires: ["ButtonGroup", "Button"],
    layout: "stack",
    render: (get) => {
      const ButtonGroup = get("ButtonGroup")!;
      const Button = get("Button")!;
      const Text = get("ButtonGroupText");
      return (
        <>
          <Axis label="horizontal">
            <ButtonGroup>
              <Button variant="outline">Cut</Button>
              <Button variant="outline">Copy</Button>
              <Button variant="outline">Paste</Button>
            </ButtonGroup>
          </Axis>
          {Text ? (
            <Axis label="with text">
              <ButtonGroup>
                <Text>https://</Text>
                <Button variant="outline">Copy</Button>
              </ButtonGroup>
            </Axis>
          ) : null}
        </>
      );
    },
  },
  {
    id: "toggle",
    title: "Toggle",
    requires: ["Toggle"],
    layout: "stack",
    render: (get) => {
      const Toggle = get("Toggle")!;
      return (
        <>
          <Axis label="variant">
            <Toggle>default</Toggle>
            <Toggle variant="outline">outline</Toggle>
          </Axis>
          <Axis label="size">
            {["sm", "default", "lg"].map((size) => (
              <Toggle key={size} size={size} variant="outline">
                {size}
              </Toggle>
            ))}
          </Axis>
          <Axis label="state">
            <Toggle defaultPressed variant="outline">
              pressed
            </Toggle>
            <Toggle disabled variant="outline">
              disabled
            </Toggle>
          </Axis>
        </>
      );
    },
  },
  {
    id: "toggle-group",
    title: "Toggle Group",
    requires: ["ToggleGroup", "ToggleGroupItem"],
    layout: "stack",
    render: (get) => {
      const ToggleGroup = get("ToggleGroup")!;
      const Item = get("ToggleGroupItem")!;
      return (
        <>
          <Axis label="default">
            <ToggleGroup defaultValue={["left"]}>
              <Item value="left">Left</Item>
              <Item value="center">Center</Item>
              <Item value="right">Right</Item>
            </ToggleGroup>
          </Axis>
          <Axis label="outline, joined">
            <ToggleGroup variant="outline" spacing={0} defaultValue={["bold"]}>
              <Item value="bold">B</Item>
              <Item value="italic">I</Item>
              <Item value="underline">U</Item>
            </ToggleGroup>
          </Axis>
        </>
      );
    },
  },
  {
    id: "checkbox",
    title: "Checkbox",
    requires: ["Checkbox"],
    render: (get) => {
      const Checkbox = get("Checkbox")!;
      const states: [string, Record<string, unknown>][] = [
        ["unchecked", {}],
        ["checked", { defaultChecked: true }],
        ["indeterminate", { indeterminate: true }],
        ["disabled", { disabled: true }],
      ];
      return states.map(([label, props]) => (
        <label key={label} className="flex items-center gap-2 text-sm">
          <Checkbox {...props} />
          {label}
        </label>
      ));
    },
  },
  {
    id: "switch",
    title: "Switch",
    requires: ["Switch"],
    layout: "stack",
    render: (get) => {
      const Switch = get("Switch")!;
      return (
        <>
          <Axis label="size">
            <Switch size="sm" />
            <Switch />
          </Axis>
          <Axis label="state">
            <Switch defaultChecked />
            <Switch disabled />
            <Switch defaultChecked disabled />
          </Axis>
        </>
      );
    },
  },
  {
    id: "radio-group",
    title: "Radio Group",
    requires: ["RadioGroup", "RadioGroupItem"],
    render: (get) => {
      const RadioGroup = get("RadioGroup")!;
      const Item = get("RadioGroupItem")!;
      return (
        <RadioGroup defaultValue="comfortable">
          {["default", "comfortable", "compact"].map((value) => (
            <label key={value} className="flex items-center gap-2 text-sm">
              <Item value={value} />
              {value}
            </label>
          ))}
        </RadioGroup>
      );
    },
  },
  {
    id: "input",
    title: "Input",
    requires: ["Input"],
    layout: "stack",
    render: (get) => {
      const Input = get("Input")!;
      return (
        <>
          <Axis label="default">
            <Input defaultValue="Hello world" />
          </Axis>
          <Axis label="placeholder">
            <Input placeholder="you@example.com" />
          </Axis>
          <Axis label="invalid">
            <Input aria-invalid defaultValue="not-an-email" />
          </Axis>
          <Axis label="disabled">
            <Input disabled placeholder="Disabled" />
          </Axis>
        </>
      );
    },
  },
  {
    id: "textarea",
    title: "Textarea",
    requires: ["Textarea"],
    layout: "stack",
    render: (get) => {
      const Textarea = get("Textarea")!;
      return (
        <>
          <Axis label="placeholder">
            <Textarea placeholder="Type your message here." />
          </Axis>
          <Axis label="disabled">
            <Textarea disabled placeholder="Disabled" />
          </Axis>
        </>
      );
    },
  },
  {
    id: "label",
    title: "Label",
    requires: ["Label"],
    render: (get) => {
      const Label = get("Label")!;
      return <Label>Email address</Label>;
    },
  },
  {
    id: "slider",
    title: "Slider",
    requires: ["Slider"],
    layout: "stack",
    render: (get) => {
      const Slider = get("Slider")!;
      return (
        <>
          <Axis label="single">
            <Slider defaultValue={[50]} />
          </Axis>
          <Axis label="range">
            <Slider defaultValue={[25, 75]} />
          </Axis>
          <Axis label="disabled">
            <Slider defaultValue={[40]} disabled />
          </Axis>
        </>
      );
    },
  },
  {
    id: "input-otp",
    title: "Input OTP",
    requires: ["InputOTP", "InputOTPGroup", "InputOTPSlot"],
    render: (get) => {
      const InputOTP = get("InputOTP")!;
      const Group = get("InputOTPGroup")!;
      const Slot = get("InputOTPSlot")!;
      const Separator = get("InputOTPSeparator");
      return (
        <InputOTP maxLength={6}>
          <Group>
            {[0, 1, 2].map((i) => (
              <Slot key={i} index={i} />
            ))}
          </Group>
          {Separator ? <Separator /> : null}
          <Group>
            {[3, 4, 5].map((i) => (
              <Slot key={i} index={i} />
            ))}
          </Group>
        </InputOTP>
      );
    },
  },
  {
    id: "native-select",
    title: "Native Select",
    requires: ["NativeSelect", "NativeSelectOption"],
    layout: "stack",
    render: (get) => {
      const NativeSelect = get("NativeSelect")!;
      const Option = get("NativeSelectOption")!;
      const options = ["Apple", "Banana", "Blueberry"];
      return (
        <>
          <Axis label="size">
            <NativeSelect size="sm" defaultValue="Apple">
              {options.map((o) => (
                <Option key={o} value={o}>
                  {o}
                </Option>
              ))}
            </NativeSelect>
            <NativeSelect defaultValue="Apple">
              {options.map((o) => (
                <Option key={o} value={o}>
                  {o}
                </Option>
              ))}
            </NativeSelect>
          </Axis>
          <Axis label="disabled">
            <NativeSelect disabled defaultValue="Apple">
              {options.map((o) => (
                <Option key={o} value={o}>
                  {o}
                </Option>
              ))}
            </NativeSelect>
          </Axis>
        </>
      );
    },
  },
  {
    id: "select",
    title: "Select",
    requires: ["Select", "SelectTrigger", "SelectValue", "SelectContent", "SelectItem"],
    layout: "stack",
    render: (get) => {
      const Select = get("Select")!;
      const Trigger = get("SelectTrigger")!;
      const Value = get("SelectValue")!;
      const Content = get("SelectContent")!;
      const Item = get("SelectItem")!;
      const fruits = ["Apple", "Banana", "Blueberry"];
      const items = fruits.map((f) => (
        <Item key={f} value={f}>
          {f}
        </Item>
      ));
      return (
        <>
          <Axis label="placeholder">
            <Select>
              <Trigger className="w-40">
                <Value placeholder="Pick a fruit" />
              </Trigger>
              <Content>{items}</Content>
            </Select>
          </Axis>
          <Axis label="size">
            <Select defaultValue="Apple">
              <Trigger size="sm" className="w-40">
                <Value />
              </Trigger>
              <Content>{items}</Content>
            </Select>
            <Select defaultValue="Apple">
              <Trigger className="w-40">
                <Value />
              </Trigger>
              <Content>{items}</Content>
            </Select>
          </Axis>
        </>
      );
    },
  },

  // ----- Display -----
  {
    id: "badge",
    title: "Badge",
    requires: ["Badge"],
    render: (get) => {
      const Badge = get("Badge")!;
      return BADGE_VARIANTS.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ));
    },
  },
  {
    id: "alert",
    title: "Alert",
    requires: ["Alert", "AlertTitle", "AlertDescription"],
    layout: "stack",
    render: (get) => {
      const Alert = get("Alert")!;
      const Title = get("AlertTitle")!;
      const Description = get("AlertDescription")!;
      return (
        <>
          <Axis label="default">
            <Alert>
              <Title>Heads up</Title>
              <Description>You can add components to your app using the CLI.</Description>
            </Alert>
          </Axis>
          <Axis label="destructive">
            <Alert variant="destructive">
              <Title>Something went wrong</Title>
              <Description>Your session has expired. Please log in again.</Description>
            </Alert>
          </Axis>
        </>
      );
    },
  },
  {
    id: "avatar",
    title: "Avatar",
    requires: ["Avatar", "AvatarFallback"],
    layout: "stack",
    render: (get) => {
      const Avatar = get("Avatar")!;
      const Fallback = get("AvatarFallback")!;
      const Group = get("AvatarGroup");
      const GroupCount = get("AvatarGroupCount");
      return (
        <>
          <Axis label="size">
            {["sm", "default", "lg"].map((size) => (
              <Avatar key={size} size={size}>
                <Fallback>CN</Fallback>
              </Avatar>
            ))}
          </Axis>
          {Group ? (
            <Axis label="group">
              <Group>
                {["AB", "CD", "EF"].map((initials) => (
                  <Avatar key={initials}>
                    <Fallback>{initials}</Fallback>
                  </Avatar>
                ))}
                {GroupCount ? <GroupCount>+3</GroupCount> : null}
              </Group>
            </Axis>
          ) : null}
        </>
      );
    },
  },
  {
    id: "kbd",
    title: "Kbd",
    requires: ["Kbd"],
    layout: "stack",
    render: (get) => {
      const Kbd = get("Kbd")!;
      const Group = get("KbdGroup");
      return (
        <>
          <Axis label="single">
            {["⌘", "⇧", "Esc", "Enter"].map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </Axis>
          {Group ? (
            <Axis label="group">
              <Group>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </Group>
            </Axis>
          ) : null}
        </>
      );
    },
  },
  {
    id: "skeleton",
    title: "Skeleton",
    requires: ["Skeleton"],
    render: (get) => {
      const Skeleton = get("Skeleton")!;
      return (
        <div className="flex w-full items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      );
    },
  },
  {
    id: "spinner",
    title: "Spinner",
    requires: ["Spinner"],
    render: (get) => {
      const Spinner = get("Spinner")!;
      return ["size-4", "size-6", "size-8"].map((size) => <Spinner key={size} className={size} />);
    },
  },
  {
    id: "progress",
    title: "Progress",
    requires: ["Progress"],
    layout: "stack",
    render: (get) => {
      const Progress = get("Progress")!;
      const Label = get("ProgressLabel");
      const Value = get("ProgressValue");
      return (
        <>
          {[25, 60, 100].map((value) => (
            <Progress key={value} value={value} />
          ))}
          {Label && Value ? (
            <Progress value={72}>
              <Label>Uploading</Label>
              <Value />
            </Progress>
          ) : null}
        </>
      );
    },
  },
  {
    id: "separator",
    title: "Separator",
    requires: ["Separator"],
    layout: "stack",
    render: (get) => {
      const Separator = get("Separator")!;
      return (
        <>
          <Axis label="horizontal">
            <div className="w-full">
              <Separator />
            </div>
          </Axis>
          <Axis label="vertical">
            <div className="flex h-8 items-center gap-3 text-sm">
              <span>Blog</span>
              <Separator orientation="vertical" />
              <span>Docs</span>
              <Separator orientation="vertical" />
              <span>Source</span>
            </div>
          </Axis>
        </>
      );
    },
  },
  {
    id: "empty",
    title: "Empty",
    requires: ["Empty", "EmptyHeader", "EmptyTitle", "EmptyDescription"],
    render: (get) => {
      const Empty = get("Empty")!;
      const Header = get("EmptyHeader")!;
      const Title = get("EmptyTitle")!;
      const Description = get("EmptyDescription")!;
      const Media = get("EmptyMedia");
      return (
        <Empty className="w-full">
          <Header>
            {Media ? <Media variant="icon">∅</Media> : null}
            <Title>No results found</Title>
            <Description>Try adjusting your filters or search terms.</Description>
          </Header>
        </Empty>
      );
    },
  },
  {
    id: "aspect-ratio",
    title: "Aspect Ratio",
    requires: ["AspectRatio"],
    render: (get) => {
      const AspectRatio = get("AspectRatio")!;
      return (
        <div className="w-full">
          <AspectRatio
            ratio={16 / 9}
            className="flex items-center justify-center rounded-lg bg-muted font-mono text-xs text-muted-foreground"
          >
            16 / 9
          </AspectRatio>
        </div>
      );
    },
  },

  // ----- Composite -----
  {
    id: "card",
    title: "Card",
    requires: ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent"],
    layout: "stack",
    render: (get) => {
      const Card = get("Card")!;
      const Header = get("CardHeader")!;
      const Title = get("CardTitle")!;
      const Description = get("CardDescription")!;
      const Content = get("CardContent")!;
      const Footer = get("CardFooter");
      const Button = get("Button");
      return (
        <>
          <Axis label="default">
            <Card className="w-full">
              <Header>
                <Title>Project settings</Title>
                <Description>Manage how your project is deployed.</Description>
              </Header>
              <Content>Deployments are triggered on every push to main.</Content>
              {Footer && Button ? (
                <Footer>
                  <Button variant="outline">Cancel</Button>
                  <Button>Save</Button>
                </Footer>
              ) : null}
            </Card>
          </Axis>
          <Axis label="size sm">
            <Card size="sm" className="w-full">
              <Header>
                <Title>Compact</Title>
                <Description>Tighter spacing.</Description>
              </Header>
              <Content>Useful inside dense layouts.</Content>
            </Card>
          </Axis>
        </>
      );
    },
  },
  {
    id: "tabs",
    title: "Tabs",
    requires: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
    layout: "stack",
    render: (get) => {
      const Tabs = get("Tabs")!;
      const List = get("TabsList")!;
      const Trigger = get("TabsTrigger")!;
      const Content = get("TabsContent")!;
      const panels = (
        <>
          <Content value="account">Update your account details.</Content>
          <Content value="password">Change your password here.</Content>
        </>
      );
      return (
        <>
          <Axis label="default">
            <Tabs defaultValue="account" className="w-full">
              <List>
                <Trigger value="account">Account</Trigger>
                <Trigger value="password">Password</Trigger>
              </List>
              {panels}
            </Tabs>
          </Axis>
          <Axis label="line">
            <Tabs defaultValue="account" className="w-full">
              <List variant="line">
                <Trigger value="account">Account</Trigger>
                <Trigger value="password">Password</Trigger>
              </List>
              {panels}
            </Tabs>
          </Axis>
        </>
      );
    },
  },
  {
    id: "accordion",
    title: "Accordion",
    requires: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
    render: (get) => {
      const Accordion = get("Accordion")!;
      const Item = get("AccordionItem")!;
      const Trigger = get("AccordionTrigger")!;
      const Content = get("AccordionContent")!;
      return (
        <Accordion className="w-full">
          <Item>
            <Trigger>Is it accessible?</Trigger>
            <Content>Yes. It follows the WAI-ARIA disclosure pattern.</Content>
          </Item>
          <Item>
            <Trigger>Is it styled?</Trigger>
            <Content>It ships with sensible defaults you can override.</Content>
          </Item>
        </Accordion>
      );
    },
  },
  {
    id: "collapsible",
    title: "Collapsible",
    requires: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
    render: (get) => {
      const Collapsible = get("Collapsible")!;
      const Trigger = get("CollapsibleTrigger")!;
      const Content = get("CollapsibleContent")!;
      const Button = get("Button");
      return (
        <Collapsible className="w-full">
          <Trigger render={Button ? <Button variant="outline" /> : undefined}>
            Toggle details
          </Trigger>
          <Content className="pt-2 text-sm text-muted-foreground">
            Collapsed content revealed on toggle.
          </Content>
        </Collapsible>
      );
    },
  },
  {
    id: "table",
    title: "Table",
    requires: ["Table", "TableHeader", "TableBody", "TableRow", "TableHead", "TableCell"],
    render: (get) => {
      const Table = get("Table")!;
      const Header = get("TableHeader")!;
      const Body = get("TableBody")!;
      const Row = get("TableRow")!;
      const Head = get("TableHead")!;
      const Cell = get("TableCell")!;
      const rows = [
        ["INV001", "Paid", "$250.00"],
        ["INV002", "Pending", "$150.00"],
        ["INV003", "Unpaid", "$350.00"],
      ];
      return (
        <Table>
          <Header>
            <Row>
              <Head>Invoice</Head>
              <Head>Status</Head>
              <Head className="text-right">Amount</Head>
            </Row>
          </Header>
          <Body>
            {rows.map(([invoice, status, amount]) => (
              <Row key={invoice}>
                <Cell className="font-medium">{invoice}</Cell>
                <Cell>{status}</Cell>
                <Cell className="text-right">{amount}</Cell>
              </Row>
            ))}
          </Body>
        </Table>
      );
    },
  },
  {
    id: "breadcrumb",
    title: "Breadcrumb",
    requires: [
      "Breadcrumb",
      "BreadcrumbList",
      "BreadcrumbItem",
      "BreadcrumbLink",
      "BreadcrumbPage",
      "BreadcrumbSeparator",
    ],
    render: (get) => {
      const Breadcrumb = get("Breadcrumb")!;
      const List = get("BreadcrumbList")!;
      const Item = get("BreadcrumbItem")!;
      const Link = get("BreadcrumbLink")!;
      const Page = get("BreadcrumbPage")!;
      const Separator = get("BreadcrumbSeparator")!;
      return (
        <Breadcrumb>
          <List>
            <Item>
              <Link href="#">Home</Link>
            </Item>
            <Separator />
            <Item>
              <Link href="#">Components</Link>
            </Item>
            <Separator />
            <Item>
              <Page>Breadcrumb</Page>
            </Item>
          </List>
        </Breadcrumb>
      );
    },
  },
  {
    id: "pagination",
    title: "Pagination",
    requires: ["Pagination", "PaginationContent", "PaginationItem", "PaginationLink"],
    render: (get) => {
      const Pagination = get("Pagination")!;
      const Content = get("PaginationContent")!;
      const Item = get("PaginationItem")!;
      const PageLink = get("PaginationLink")!;
      const Previous = get("PaginationPrevious");
      const Next = get("PaginationNext");
      const Ellipsis = get("PaginationEllipsis");
      return (
        <Pagination>
          <Content>
            {Previous ? (
              <Item>
                <Previous href="#" />
              </Item>
            ) : null}
            {[1, 2, 3].map((page) => (
              <Item key={page}>
                <PageLink href="#" isActive={page === 2}>
                  {page}
                </PageLink>
              </Item>
            ))}
            {Ellipsis ? (
              <Item>
                <Ellipsis />
              </Item>
            ) : null}
            {Next ? (
              <Item>
                <Next href="#" />
              </Item>
            ) : null}
          </Content>
        </Pagination>
      );
    },
  },
  {
    id: "scroll-area",
    title: "Scroll Area",
    requires: ["ScrollArea"],
    render: (get) => {
      const ScrollArea = get("ScrollArea")!;
      return (
        <ScrollArea className="h-32 w-full rounded-lg border p-3">
          <div className="flex flex-col gap-2 text-sm">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i}>Item {i + 1}</span>
            ))}
          </div>
        </ScrollArea>
      );
    },
  },
  {
    id: "calendar",
    title: "Calendar",
    requires: ["Calendar"],
    render: (get) => {
      const Calendar = get("Calendar")!;
      return <Calendar mode="single" className="rounded-lg border" />;
    },
  },
  {
    id: "command",
    title: "Command",
    requires: ["Command", "CommandInput", "CommandList", "CommandItem"],
    render: (get) => {
      const Command = get("Command")!;
      const Input = get("CommandInput")!;
      const List = get("CommandList")!;
      const Item = get("CommandItem")!;
      const Empty = get("CommandEmpty");
      const Group = get("CommandGroup");
      const items = ["Calendar", "Search emoji", "Calculator"].map((label) => (
        <Item key={label}>{label}</Item>
      ));
      return (
        <Command className="w-full rounded-lg border">
          <Input placeholder="Type a command..." />
          <List>
            {Empty ? <Empty>No results found.</Empty> : null}
            {Group ? <Group heading="Suggestions">{items}</Group> : items}
          </List>
        </Command>
      );
    },
  },

  // ----- Overlays -----
  // Base UI triggers render a bare <button>, so they take the app's own Button
  // through `render` to pick up real shadcn styling.
  {
    id: "tooltip",
    title: "Tooltip",
    requires: ["Tooltip", "TooltipTrigger", "TooltipContent", "Button"],
    render: (get) => {
      const Tooltip = get("Tooltip")!;
      const Trigger = get("TooltipTrigger")!;
      const Content = get("TooltipContent")!;
      const Button = get("Button")!;
      const Provider = get("TooltipProvider");
      const tooltip = (
        <Tooltip>
          <Trigger render={<Button variant="outline" />}>Hover me</Trigger>
          <Content>Add to library</Content>
        </Tooltip>
      );
      return Provider ? <Provider>{tooltip}</Provider> : tooltip;
    },
  },
  {
    id: "popover",
    title: "Popover",
    requires: ["Popover", "PopoverTrigger", "PopoverContent", "Button"],
    render: (get) => {
      const Popover = get("Popover")!;
      const Trigger = get("PopoverTrigger")!;
      const Content = get("PopoverContent")!;
      const Button = get("Button")!;
      const Title = get("PopoverTitle");
      const Description = get("PopoverDescription");
      return (
        <Popover>
          <Trigger render={<Button variant="outline" />}>Open popover</Trigger>
          <Content>
            {Title ? <Title>Dimensions</Title> : null}
            {Description ? (
              <Description>Set the dimensions for the layer.</Description>
            ) : (
              "Set the dimensions for the layer."
            )}
          </Content>
        </Popover>
      );
    },
  },
  {
    id: "hover-card",
    title: "Hover Card",
    requires: ["HoverCard", "HoverCardTrigger", "HoverCardContent", "Button"],
    render: (get) => {
      const HoverCard = get("HoverCard")!;
      const Trigger = get("HoverCardTrigger")!;
      const Content = get("HoverCardContent")!;
      const Button = get("Button")!;
      return (
        <HoverCard>
          <Trigger render={<Button variant="link" />}>@shadcn</Trigger>
          <Content>The React framework created and maintained by @vercel.</Content>
        </HoverCard>
      );
    },
  },
  {
    id: "dialog",
    title: "Dialog",
    requires: ["Dialog", "DialogTrigger", "DialogContent", "DialogTitle", "Button"],
    render: (get) => {
      const Dialog = get("Dialog")!;
      const Trigger = get("DialogTrigger")!;
      const Content = get("DialogContent")!;
      const Title = get("DialogTitle")!;
      const Button = get("Button")!;
      const Header = get("DialogHeader");
      const Description = get("DialogDescription");
      const body = (
        <>
          <Title>Edit profile</Title>
          {Description ? (
            <Description>Make changes to your profile here.</Description>
          ) : null}
        </>
      );
      return (
        <Dialog>
          <Trigger render={<Button variant="outline" />}>Open dialog</Trigger>
          <Content>{Header ? <Header>{body}</Header> : body}</Content>
        </Dialog>
      );
    },
  },
  {
    id: "sheet",
    title: "Sheet",
    requires: ["Sheet", "SheetTrigger", "SheetContent", "SheetTitle", "Button"],
    render: (get) => {
      const Sheet = get("Sheet")!;
      const Trigger = get("SheetTrigger")!;
      const Content = get("SheetContent")!;
      const Title = get("SheetTitle")!;
      const Button = get("Button")!;
      const Header = get("SheetHeader");
      const Description = get("SheetDescription");
      const body = (
        <>
          <Title>Edit profile</Title>
          {Description ? <Description>Slides in from the edge.</Description> : null}
        </>
      );
      return (
        <Sheet>
          <Trigger render={<Button variant="outline" />}>Open sheet</Trigger>
          <Content>{Header ? <Header>{body}</Header> : body}</Content>
        </Sheet>
      );
    },
  },
  {
    id: "drawer",
    title: "Drawer",
    requires: ["Drawer", "DrawerTrigger", "DrawerContent", "DrawerTitle", "Button"],
    render: (get) => {
      const Drawer = get("Drawer")!;
      const Trigger = get("DrawerTrigger")!;
      const Content = get("DrawerContent")!;
      const Title = get("DrawerTitle")!;
      const Button = get("Button")!;
      const Header = get("DrawerHeader");
      const Description = get("DrawerDescription");
      const body = (
        <>
          <Title>Are you sure?</Title>
          {Description ? <Description>This action cannot be undone.</Description> : null}
        </>
      );
      return (
        <Drawer>
          <Trigger render={<Button variant="outline" />}>Open drawer</Trigger>
          <Content>{Header ? <Header>{body}</Header> : body}</Content>
        </Drawer>
      );
    },
  },
  {
    id: "dropdown-menu",
    title: "Dropdown Menu",
    requires: [
      "DropdownMenu",
      "DropdownMenuTrigger",
      "DropdownMenuContent",
      "DropdownMenuItem",
      "Button",
    ],
    render: (get) => {
      const DropdownMenu = get("DropdownMenu")!;
      const Trigger = get("DropdownMenuTrigger")!;
      const Content = get("DropdownMenuContent")!;
      const Item = get("DropdownMenuItem")!;
      const Button = get("Button")!;
      const Label = get("DropdownMenuLabel");
      const Separator = get("DropdownMenuSeparator");
      return (
        <DropdownMenu>
          <Trigger render={<Button variant="outline" />}>Open menu</Trigger>
          <Content>
            {Label ? <Label>My account</Label> : null}
            {Separator ? <Separator /> : null}
            {["Profile", "Billing", "Settings"].map((label) => (
              <Item key={label}>{label}</Item>
            ))}
          </Content>
        </DropdownMenu>
      );
    },
  },
  {
    id: "alert-dialog",
    title: "Alert Dialog",
    requires: [
      "AlertDialog",
      "AlertDialogTrigger",
      "AlertDialogContent",
      "AlertDialogTitle",
      "AlertDialogDescription",
      "Button",
    ],
    render: (get) => {
      const AlertDialog = get("AlertDialog")!;
      const Trigger = get("AlertDialogTrigger")!;
      const Content = get("AlertDialogContent")!;
      const Title = get("AlertDialogTitle")!;
      const Description = get("AlertDialogDescription")!;
      const Button = get("Button")!;
      const Header = get("AlertDialogHeader");
      const Footer = get("AlertDialogFooter");
      const Action = get("AlertDialogAction");
      const Cancel = get("AlertDialogCancel");
      const body = (
        <>
          <Title>Are you absolutely sure?</Title>
          <Description>This permanently deletes your account.</Description>
        </>
      );
      return (
        <AlertDialog>
          <Trigger render={<Button variant="outline" />}>Delete account</Trigger>
          <Content>
            {Header ? <Header>{body}</Header> : body}
            {Footer && Action && Cancel ? (
              <Footer>
                <Cancel>Cancel</Cancel>
                <Action>Continue</Action>
              </Footer>
            ) : null}
          </Content>
        </AlertDialog>
      );
    },
  },
  {
    id: "context-menu",
    title: "Context Menu",
    requires: ["ContextMenu", "ContextMenuTrigger", "ContextMenuContent", "ContextMenuItem"],
    render: (get) => {
      const ContextMenu = get("ContextMenu")!;
      const Trigger = get("ContextMenuTrigger")!;
      const Content = get("ContextMenuContent")!;
      const Item = get("ContextMenuItem")!;
      const Separator = get("ContextMenuSeparator");
      const Shortcut = get("ContextMenuShortcut");
      return (
        <ContextMenu>
          <Trigger className="flex h-20 w-full items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            Right click here
          </Trigger>
          <Content>
            <Item>
              Back {Shortcut ? <Shortcut>⌘[</Shortcut> : null}
            </Item>
            <Item>Forward</Item>
            {Separator ? <Separator /> : null}
            <Item>Reload</Item>
          </Content>
        </ContextMenu>
      );
    },
  },
  {
    id: "menubar",
    title: "Menubar",
    requires: ["Menubar", "MenubarMenu", "MenubarTrigger", "MenubarContent", "MenubarItem"],
    render: (get) => {
      const Menubar = get("Menubar")!;
      const Menu = get("MenubarMenu")!;
      const Trigger = get("MenubarTrigger")!;
      const Content = get("MenubarContent")!;
      const Item = get("MenubarItem")!;
      const Separator = get("MenubarSeparator");
      const Shortcut = get("MenubarShortcut");
      return (
        <Menubar>
          <Menu>
            <Trigger>File</Trigger>
            <Content>
              <Item>
                New Tab {Shortcut ? <Shortcut>⌘T</Shortcut> : null}
              </Item>
              {Separator ? <Separator /> : null}
              <Item>Print</Item>
            </Content>
          </Menu>
          <Menu>
            <Trigger>Edit</Trigger>
            <Content>
              <Item>Undo</Item>
              <Item>Redo</Item>
            </Content>
          </Menu>
          <Menu>
            <Trigger>View</Trigger>
            <Content>
              <Item>Toggle sidebar</Item>
            </Content>
          </Menu>
        </Menubar>
      );
    },
  },
  {
    id: "navigation-menu",
    title: "Navigation Menu",
    requires: ["NavigationMenu", "NavigationMenuList", "NavigationMenuItem", "NavigationMenuLink"],
    render: (get) => {
      const NavigationMenu = get("NavigationMenu")!;
      const List = get("NavigationMenuList")!;
      const Item = get("NavigationMenuItem")!;
      const Link = get("NavigationMenuLink")!;
      const Trigger = get("NavigationMenuTrigger");
      const Content = get("NavigationMenuContent");
      return (
        <NavigationMenu>
          <List>
            {Trigger && Content ? (
              <Item>
                <Trigger>Getting started</Trigger>
                <Content>
                  <div className="w-56 p-2">
                    <Link href="#">Introduction</Link>
                    <Link href="#">Installation</Link>
                  </div>
                </Content>
              </Item>
            ) : null}
            <Item>
              <Link href="#">Docs</Link>
            </Item>
            <Item>
              <Link href="#">Blog</Link>
            </Item>
          </List>
        </NavigationMenu>
      );
    },
  },
  {
    id: "combobox",
    title: "Combobox",
    requires: ["Combobox", "ComboboxInput", "ComboboxContent", "ComboboxList", "ComboboxItem"],
    render: (get) => {
      const Combobox = get("Combobox")!;
      const Input = get("ComboboxInput")!;
      const Content = get("ComboboxContent")!;
      const List = get("ComboboxList")!;
      const Item = get("ComboboxItem")!;
      const Empty = get("ComboboxEmpty");
      const fruits = ["Apple", "Banana", "Blueberry", "Grapes", "Pineapple"];
      return (
        <Combobox items={fruits}>
          <Input placeholder="Search fruit..." className="w-full" />
          <Content>
            {Empty ? <Empty>No fruit found.</Empty> : null}
            <List>
              {fruits.map((fruit) => (
                <Item key={fruit} value={fruit}>
                  {fruit}
                </Item>
              ))}
            </List>
          </Content>
        </Combobox>
      );
    },
  },
  {
    id: "field",
    title: "Field",
    requires: ["Field", "FieldLabel", "FieldDescription", "Input"],
    layout: "stack",
    render: (get) => {
      const Field = get("Field")!;
      const FieldLabel = get("FieldLabel")!;
      const FieldDescription = get("FieldDescription")!;
      const Input = get("Input")!;
      const Switch = get("Switch");
      return (
        <>
          <Axis label="vertical">
            <Field>
              <FieldLabel htmlFor="showcase-field-name">Name</FieldLabel>
              <Input id="showcase-field-name" placeholder="Ada Lovelace" />
              <FieldDescription>This is your public display name.</FieldDescription>
            </Field>
          </Axis>
          {Switch ? (
            <Axis label="horizontal">
              <Field orientation="horizontal">
                <Switch id="showcase-field-switch" />
                <FieldLabel htmlFor="showcase-field-switch">Enable notifications</FieldLabel>
              </Field>
            </Axis>
          ) : null}
        </>
      );
    },
  },
  {
    id: "input-group",
    title: "Input Group",
    requires: ["InputGroup", "InputGroupInput", "InputGroupAddon"],
    layout: "stack",
    render: (get) => {
      const InputGroup = get("InputGroup")!;
      const Input = get("InputGroupInput")!;
      const Addon = get("InputGroupAddon")!;
      const Text = get("InputGroupText");
      const GroupButton = get("InputGroupButton");
      return (
        <>
          <Axis label="inline-start">
            <InputGroup>
              <Addon>{Text ? <Text>@</Text> : "@"}</Addon>
              <Input placeholder="username" />
            </InputGroup>
          </Axis>
          {GroupButton ? (
            <Axis label="inline-end">
              <InputGroup>
                <Input placeholder="Search docs..." />
                <Addon align="inline-end">
                  <GroupButton>Go</GroupButton>
                </Addon>
              </InputGroup>
            </Axis>
          ) : null}
        </>
      );
    },
  },
  {
    id: "item",
    title: "Item",
    requires: ["Item", "ItemContent", "ItemTitle", "ItemDescription"],
    layout: "stack",
    render: (get) => {
      const Item = get("Item")!;
      const Content = get("ItemContent")!;
      const Title = get("ItemTitle")!;
      const Description = get("ItemDescription")!;
      const Media = get("ItemMedia");
      const Actions = get("ItemActions");
      const Button = get("Button");
      const body = (
        <>
          {Media ? <Media variant="icon">◆</Media> : null}
          <Content>
            <Title>Basic plan</Title>
            <Description>Everything you need to get started.</Description>
          </Content>
          {Actions && Button ? (
            <Actions>
              <Button variant="outline" size="sm">
                Choose
              </Button>
            </Actions>
          ) : null}
        </>
      );
      return (
        <>
          {["default", "outline", "muted"].map((variant) => (
            <Axis key={variant} label={variant}>
              <Item variant={variant} className="w-full">
                {body}
              </Item>
            </Axis>
          ))}
        </>
      );
    },
  },
  {
    id: "carousel",
    title: "Carousel",
    requires: ["Carousel", "CarouselContent", "CarouselItem"],
    render: (get) => {
      const Carousel = get("Carousel")!;
      const Content = get("CarouselContent")!;
      const Item = get("CarouselItem")!;
      const Previous = get("CarouselPrevious");
      const Next = get("CarouselNext");
      return (
        <div className="w-full px-11">
          <Carousel>
            <Content>
              {[1, 2, 3].map((n) => (
                <Item key={n}>
                  <div className="flex aspect-square items-center justify-center rounded-lg bg-muted text-2xl font-semibold">
                    {n}
                  </div>
                </Item>
              ))}
            </Content>
            {Previous ? <Previous /> : null}
            {Next ? <Next /> : null}
          </Carousel>
        </div>
      );
    },
  },
  {
    id: "resizable",
    title: "Resizable",
    requires: ["ResizablePanelGroup", "ResizablePanel", "ResizableHandle"],
    render: (get) => {
      const Group = get("ResizablePanelGroup")!;
      const Panel = get("ResizablePanel")!;
      const Handle = get("ResizableHandle")!;
      return (
        <Group direction="horizontal" className="h-32 w-full rounded-lg border">
          <Panel defaultSize={50}>
            <div className="flex h-full items-center justify-center text-sm">One</div>
          </Panel>
          <Handle withHandle />
          <Panel defaultSize={50}>
            <div className="flex h-full items-center justify-center text-sm">Two</div>
          </Panel>
        </Group>
      );
    },
  },
  {
    id: "sidebar",
    title: "Sidebar",
    requires: [
      "SidebarProvider",
      "Sidebar",
      "SidebarContent",
      "SidebarGroup",
      "SidebarMenu",
      "SidebarMenuItem",
      "SidebarMenuButton",
    ],
    render: (get) => {
      const Provider = get("SidebarProvider")!;
      const Sidebar = get("Sidebar")!;
      const Content = get("SidebarContent")!;
      const Group = get("SidebarGroup")!;
      const Menu = get("SidebarMenu")!;
      const MenuItem = get("SidebarMenuItem")!;
      const MenuButton = get("SidebarMenuButton")!;
      const GroupLabel = get("SidebarGroupLabel");
      const GroupContent = get("SidebarGroupContent");
      const menu = (
        <Menu>
          {["Home", "Inbox", "Search", "Settings"].map((label, i) => (
            <MenuItem key={label}>
              <MenuButton isActive={i === 0}>{label}</MenuButton>
            </MenuItem>
          ))}
        </Menu>
      );
      return (
        // collapsible="none" renders a static block instead of a fixed
        // full-height overlay, and min-h-0 overrides the provider's min-h-svh,
        // which would otherwise stretch this card down the whole column.
        <div className="h-64 w-full overflow-hidden rounded-lg border">
          <Provider className="min-h-0">
            <Sidebar collapsible="none" className="w-full">
              <Content>
                <Group>
                  {GroupLabel ? <GroupLabel>Application</GroupLabel> : null}
                  {GroupContent ? <GroupContent>{menu}</GroupContent> : menu}
                </Group>
              </Content>
            </Sidebar>
          </Provider>
        </div>
      );
    },
  },
  {
    id: "chart",
    title: "Chart",
    // Recharts primitives are looked up by name like everything else, so the
    // package stays dependency-free. Consumers re-export them from their barrel.
    requires: ["ChartContainer", "BarChart", "Bar", "XAxis", "CartesianGrid"],
    render: (get) => {
      const ChartContainer = get("ChartContainer")!;
      const BarChart = get("BarChart")!;
      const Bar = get("Bar")!;
      const XAxis = get("XAxis")!;
      const CartesianGrid = get("CartesianGrid")!;
      const ChartTooltip = get("ChartTooltip");
      const ChartTooltipContent = get("ChartTooltipContent");
      const data = [
        { month: "Jan", desktop: 186, mobile: 80 },
        { month: "Feb", desktop: 305, mobile: 200 },
        { month: "Mar", desktop: 237, mobile: 120 },
        { month: "Apr", desktop: 73, mobile: 190 },
        { month: "May", desktop: 209, mobile: 130 },
        { month: "Jun", desktop: 214, mobile: 140 },
      ];
      const config = {
        desktop: { label: "Desktop", color: "var(--chart-1)" },
        mobile: { label: "Mobile", color: "var(--chart-2)" },
      };
      return (
        <ChartContainer config={config} className="min-h-40 w-full">
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            {ChartTooltip && ChartTooltipContent ? (
              <ChartTooltip content={<ChartTooltipContent />} />
            ) : null}
            {/* Animation off: a gallery card should paint its final state
                immediately rather than replay a 1.5s grow on every render. */}
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} isAnimationActive={false} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
      );
    },
  },
  {
    id: "sonner",
    title: "Sonner",
    requires: ["Toaster", "toast", "Button"],
    render: (get) => {
      const Button = get("Button")!;
      // `toast` is a plain function, not a component, but the lookup is the same.
      const toast = get("toast") as unknown as (message: string, options?: unknown) => void;
      return (
        <Button
          variant="outline"
          onClick={() => toast("Event created", { description: "Sunday at 9:00 AM" })}
        >
          Show toast
        </Button>
      );
    },
  },

  // ----- Chat -----
  {
    id: "bubble",
    title: "Bubble",
    requires: ["Bubble", "BubbleContent"],
    layout: "stack",
    render: (get) => {
      const Bubble = get("Bubble")!;
      const Content = get("BubbleContent")!;
      const Group = get("BubbleGroup");
      const Reactions = get("BubbleReactions");
      const variants = [
        "default",
        "secondary",
        "muted",
        "tinted",
        "outline",
        "ghost",
        "destructive",
      ];
      const bubbles = variants.map((variant) => (
        <Bubble key={variant} variant={variant}>
          <Content>{variant}</Content>
        </Bubble>
      ));
      return (
        <>
          {/* w-full matters: Bubble is max-w-[80%], so without a definite
              parent width the bubbles collapse and their labels wrap. */}
          <Axis label="variant">
            {Group ? (
              <Group className="w-full">{bubbles}</Group>
            ) : (
              <div className="flex w-full flex-col gap-2">{bubbles}</div>
            )}
          </Axis>
          <Axis label="align">
            <div className="flex w-full flex-col gap-2">
              <Bubble variant="muted" align="start">
                <Content>Aligned to start</Content>
              </Bubble>
              <Bubble align="end">
                <Content>Aligned to end</Content>
              </Bubble>
            </div>
          </Axis>
          {Reactions ? (
            <Axis label="reactions">
              <Bubble variant="muted" className="mb-3">
                <Content>Nice work on this</Content>
                <Reactions>🎉 2</Reactions>
              </Bubble>
            </Axis>
          ) : null}
        </>
      );
    },
  },
  {
    id: "message",
    title: "Message",
    requires: ["Message", "MessageContent"],
    render: (get) => {
      const Message = get("Message")!;
      const Content = get("MessageContent")!;
      const Group = get("MessageGroup");
      const Avatar = get("MessageAvatar");
      const Header = get("MessageHeader");
      const Footer = get("MessageFooter");
      const Bubble = get("Bubble");
      const BubbleContent = get("BubbleContent");
      const say = (text: string, variant: string) =>
        Bubble && BubbleContent ? (
          <Bubble variant={variant}>
            <BubbleContent>{text}</BubbleContent>
          </Bubble>
        ) : (
          text
        );
      const thread = (
        <>
          <Message align="start">
            {Avatar ? <Avatar>AI</Avatar> : null}
            <Content>
              {Header ? <Header>Assistant</Header> : null}
              {say("How can I help you today?", "muted")}
            </Content>
          </Message>
          <Message align="end">
            <Content>
              {say("Show me the component gallery.", "default")}
              {Footer ? <Footer>Sent 9:41 AM</Footer> : null}
            </Content>
          </Message>
        </>
      );
      return Group ? <Group>{thread}</Group> : thread;
    },
  },
  {
    id: "message-scroller",
    title: "Message Scroller",
    requires: [
      "MessageScroller",
      "MessageScrollerViewport",
      "MessageScrollerContent",
      "MessageScrollerItem",
    ],
    render: (get) => {
      const Scroller = get("MessageScroller")!;
      const Viewport = get("MessageScrollerViewport")!;
      const Content = get("MessageScrollerContent")!;
      const Item = get("MessageScrollerItem")!;
      const Provider = get("MessageScrollerProvider");
      const ScrollButton = get("MessageScrollerButton");
      const Bubble = get("Bubble");
      const BubbleContent = get("BubbleContent");
      const lines = [
        "First message in the thread",
        "Scroll anchoring keeps the latest turn pinned",
        "Streamed replies land here",
        "Prepended history loads above",
        "Jump-to-message works too",
        "And this is the newest message",
      ];
      const scroller = (
        <Scroller className="h-56 w-full rounded-lg border">
          <Viewport className="p-3">
            <Content className="gap-2">
              {lines.map((line, i) => (
                <Item key={line} scrollAnchor={i === lines.length - 1}>
                  {Bubble && BubbleContent ? (
                    <Bubble variant={i % 2 === 0 ? "muted" : "default"} align={i % 2 === 0 ? "start" : "end"}>
                      <BubbleContent>{line}</BubbleContent>
                    </Bubble>
                  ) : (
                    <p className="text-sm">{line}</p>
                  )}
                </Item>
              ))}
            </Content>
          </Viewport>
          {ScrollButton ? <ScrollButton /> : null}
        </Scroller>
      );
      return Provider ? <Provider>{scroller}</Provider> : scroller;
    },
  },
  {
    id: "attachment",
    title: "Attachment",
    requires: ["Attachment", "AttachmentContent", "AttachmentTitle"],
    layout: "stack",
    render: (get) => {
      const Attachment = get("Attachment")!;
      const Content = get("AttachmentContent")!;
      const Title = get("AttachmentTitle")!;
      const Media = get("AttachmentMedia");
      const Description = get("AttachmentDescription");
      const card = (props: Record<string, unknown>, name: string, meta: string) => (
        <Attachment {...props}>
          {Media ? <Media>📄</Media> : null}
          <Content>
            <Title>{name}</Title>
            {Description ? <Description>{meta}</Description> : null}
          </Content>
        </Attachment>
      );
      return (
        <>
          <Axis label="size">
            {card({ size: "xs" }, "notes.txt", "2 KB")}
            {card({ size: "sm" }, "notes.txt", "2 KB")}
            {card({}, "notes.txt", "2 KB")}
          </Axis>
          <Axis label="state">
            {card({ state: "idle" }, "idle.pdf", "Waiting")}
            {card({ state: "uploading" }, "uploading.pdf", "Uploading")}
            {card({ state: "error" }, "failed.pdf", "Upload failed")}
          </Axis>
          <Axis label="vertical">{card({ orientation: "vertical" }, "photo.png", "1.2 MB")}</Axis>
        </>
      );
    },
  },
  {
    id: "marker",
    title: "Marker",
    requires: ["Marker"],
    layout: "stack",
    render: (get) => {
      const Marker = get("Marker")!;
      const Content = get("MarkerContent");
      const Icon = get("MarkerIcon");
      const line = (text: string) => (Content ? <Content>{text}</Content> : text);
      return (
        <>
          <Axis label="default">
            <Marker>
              {Icon ? <Icon>✓</Icon> : null}
              {line("Message delivered")}
            </Marker>
          </Axis>
          <Axis label="separator">
            <Marker variant="separator">{line("Today")}</Marker>
          </Axis>
          <Axis label="border">
            <Marker variant="border">{line("Unread messages")}</Marker>
          </Axis>
        </>
      );
    },
  },
];
