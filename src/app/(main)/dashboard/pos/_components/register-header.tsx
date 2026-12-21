import { History, Monitor, Pause } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { registers, type useRegister } from "./use-register";
import { calculateOrderTotals, formatCurrency } from "./utils";

type RegisterHeaderProps = Pick<ReturnType<typeof useRegister>, "register" | "setRegister" | "held" | "switchOrder"> & {
  hasItems: boolean;
};

export function RegisterHeader({ register, setRegister, held, switchOrder, hasItems }: RegisterHeaderProps) {
  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-normal tracking-tight">Point of Sale</h1>
      <div className="flex flex-wrap items-center gap-2">
        <Select aria-label="Register" value={register} onChange={(name) => name && setRegister(String(name))}>
          <SelectTrigger size="sm">
            <Monitor />
            <SelectValue />
          </SelectTrigger>
          <SelectContent placement="bottom start" className="tabular-nums">
            <SelectGroup>
              <SelectLabel>Switch register</SelectLabel>
              {registers.map((name) => (
                <SelectItem key={name} id={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button size="sm" variant="outline" isDisabled={!hasItems} onPress={() => switchOrder()}>
          <Pause data-icon="inline-start" /> Hold
        </Button>
        <DropdownMenuTrigger>
          <Button size="sm" variant="outline" className="pr-1" isDisabled={!held.length}>
            <History data-icon="inline-start" /> Held orders
            <Badge
              variant="secondary"
              className="group-hover/button:border-input group-aria-expanded/button:border-input rounded-sm px-1.5"
            >
              {held.length}
            </Badge>
          </Button>
          <DropdownMenu placement="bottom end" className="w-64 tabular-nums">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Resume order</DropdownMenuLabel>
              {held.map((cart) => (
                <DropdownMenuItem
                  key={cart.id}
                  id={cart.id}
                  textValue={`Order #${cart.id}`}
                  onAction={() => switchOrder(cart)}
                >
                  <span className="truncate">
                    #{cart.id} · {cart.items.map((item) => item.product.name).join(", ")}
                  </span>
                  <span className="ml-auto">{formatCurrency(calculateOrderTotals(cart).total)}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenu>
        </DropdownMenuTrigger>
      </div>
    </header>
  );
}
