
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"





const formSchema = z.object({
  email: z.string()
    .nonempty('Email is required')
    .email('Invalid email'),

  password: z.string()
    .nonempty('Password is required')
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).*$/,
      'Password must be at least 8 characters, include uppercase, lowercase, number, and special character.'
    )
})



type FormFields = z.infer<typeof formSchema>

export function LoginForm() {

  const [isloading, setIsloading] = useState<boolean>(false)


  let searchparams = useSearchParams()

  const callbackUrl = searchparams.get('callbackUrl')


  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",

      password: '',
    },
  })

  
  async function onSubmit(values: FormFields) {

    setIsloading(true)

    const response = await signIn('credentials', {

      callbackUrl: callbackUrl?? '/',

      redirect: true,

      email: values.email,

      password: values.password,
    });

    setIsloading(false)

  }

  return (
    <Card className="p-6 w-sm">

      {searchparams.get('error') ?
        <h1 className="text-destructive text-2xl text-center py-3">{searchparams.get('error')}</h1> : ''}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email..." type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="Password..." type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button disabled={isloading} type="submit" className="cursor-pointer w-full hover:bg-red-500">
            {isloading && <Loader2 className="animate-spin" />} Submit</Button>
        </form>
      </Form>
    </Card>
  )
}
