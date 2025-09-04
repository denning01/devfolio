"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send, Mail, Phone, MapPin } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    form.reset();
  }
  
  const contactInfo = {
    email: 'gichabadenning254@gmail.com',
    phone: '+254759316941',
    location: 'Nairobi, Kenya',
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Get In Touch</h2>
          <p className="text-lg text-foreground/80 mt-2">I'm open to new opportunities and collaborations.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
             <h3 className="text-2xl font-headline font-bold text-foreground mb-6">Contact Information</h3>
             <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-primary"/>
                    <div>
                        <p className="font-semibold">Email</p>
                        <a href={`mailto:${contactInfo.email}`} className="text-foreground/80 hover:text-primary transition-colors">{contactInfo.email}</a>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-primary"/>
                     <div>
                        <p className="font-semibold">Phone</p>
                        <p className="text-foreground/80">{contactInfo.phone}</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <MapPin className="w-6 h-6 text-primary"/>
                     <div>
                        <p className="font-semibold">Location</p>
                        <p className="text-foreground/80">{contactInfo.location}</p>
                    </div>
                </div>
             </div>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Your message..." {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full md:w-auto">
                <Send className="mr-2 h-4 w-4"/>
                Send Message
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
