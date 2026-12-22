import DisplayOrders from "../_ui/displayOrders";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Winter Trip | Orders",
    description: "Page in which you can view your orders"
}

export default function OrdersPage() {

    return (
       <DisplayOrders />
    );

}