import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "./ui/sheet";

export const Cart = () => {
  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <div className="border-b">
            <SheetHeader>
              <div className="flex items-center gap-3.5 group">
                <div className="p-3 rounded-xl bg-primary shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
                  <ShoppingCart className="text-primary-foreground h-4 w-4" />
                </div>

                <div className="flex flex-col items-start space-y-0.5">
                  <SheetTitle className="text-primary text-xl tracking-tight">
                    Giỏ hàng của bạn
                  </SheetTitle>
                  <SheetDescription className="text-xs text-muted-foreground tracking-wide ">
                    Premium Pet Supplies
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>
          </div>
          <div className="flex flex-1 flex-col justify-between mt-8">
            {/* <div className="flex flex-col items-center justify-center gap-2">
              <ShoppingCart className="h-6 w-6 text-muted" />
              <p className="text-sm font-medium text-muted-foreground">
                Giỏ hàng trống
              </p>
            </div> */}
            <div className="flex flex-1 flex-col items-center justify-center gap-3">
              <ShoppingCart className="h-10 w-10 text-muted-foreground/40 stroke-[1.5]" />
              <p className="text-sm font-medium text-muted-foreground">
                Giỏ hàng của bạn đang trống
              </p>
            </div>
            <div className="flex flex-col px-4 py-3 w-full pb-4 space-y-2 bg-muted/40 ">
              <div className="flex items-center justify-between">
                <p className="text-md font-semibold">Tổng cộng:</p>
                <p className="text-lg font-bold text-primary">0đ</p>
              </div>
              <Button>Thanh toán</Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
