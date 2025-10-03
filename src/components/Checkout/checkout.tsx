import React, { useRef } from 'react'
import { Button } from '../ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function checkout({ cartId }: { cartId: string }) {

    let detailsinput = useRef<HTMLInputElement | null>(null)
    let cityinput = useRef<HTMLInputElement | null>(null)
    let phoneinput = useRef<HTMLInputElement | null>(null)

    async function checkoutsession() {

        const shippingaddress = {

            details: detailsinput.current?.value,

            city: cityinput.current?.value,

            phone: phoneinput.current?.value
        }

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`, {

            method: 'POST',

            body: JSON.stringify({ shippingaddress }),

            headers: {

                token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YmRmNjkxYzE1YTViMTQ3MzY5ZjBmYiIsIm5hbWUiOiJIYXplbSBIYW1keSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU3Mjc5ODkwLCJleHAiOjE3NjUwNTU4OTB9.1JqegwtOUWVwN9Ac-kqX6-67b-HiMw-EK9RBJHFFL0Y"
            }
        })

        const data = await response.json();

        if (data.status === 'success') {

            location.href = data.session.url
        }


    }

    return <>

        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button >Proceed to Checkout →</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>ADD ShippingAdress</DialogTitle>
                        <DialogDescription>
                            Please Add ShippingAdress
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="city">City</Label>
                            <Input ref={cityinput} id="city" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">Phone</Label>
                            <Input ref={phoneinput} id="phone" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="details">Details</Label>
                            <Input ref={detailsinput} id="details" />
                        </div>

                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Cash</Button>
                        <Button onClick={checkoutsession} className='cursor-pointer' type="submit">Visa</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>


    </>

}

