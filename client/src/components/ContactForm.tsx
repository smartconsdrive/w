import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const contactFormSchema = z.object({
  name: z.string().min(2, "Numele trebuie să aibă cel puțin 2 caractere"),
  email: z.string().email("Adresa de email nu este validă"),
  phone: z.string().optional(),
  service: z.string().min(1, "Vă rugăm să selectați un serviciu"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const { toast } = useToast();
  const [location] = useLocation();
  const [emailJsInitialized, setEmailJsInitialized] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  // Handle query parameter for service preselection
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const service = urlParams.get('service');
      if (service === 'modificare-registrul-comertului') {
        form.setValue('service', 'Modificare Registrul Comerțului');
      }
    }
  }, [location, form]);

  // Initialize EmailJS
  const initializeEmailJS = () => {
    if (typeof window !== 'undefined' && (window as any).emailjs && !emailJsInitialized) {
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || process.env.EMAILJS_PUBLIC_KEY || "your_public_key";
      (window as any).emailjs.init(publicKey);
      setEmailJsInitialized(true);
    }
  };

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      // Initialize EmailJS if not already done
      initializeEmailJS();

      // Send via EmailJS
      if (typeof window !== 'undefined' && (window as any).emailjs && emailJsInitialized) {
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || process.env.EMAILJS_SERVICE_ID || "your_service_id";
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || process.env.EMAILJS_TEMPLATE_ID || "your_template_id";
        
        try {
          await (window as any).emailjs.send(serviceId, templateId, {
            from_name: data.name,
            from_email: data.email,
            phone: data.phone,
            service: data.service,
            message: data.message,
          });
        } catch (emailError) {
          console.warn("EmailJS failed, saving to backend only:", emailError);
        }
      }

      // Also save to backend
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Mesaj trimis cu succes!",
        description: "Vă vom contacta în curând pentru a discuta nevoile dumneavoastră.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Eroare la trimiterea mesajului",
        description: error instanceof Error ? error.message : "Vă rugăm să încercați din nou.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-8">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800">Solicită o ofertă gratuită</h3>
      <Form {...form}>
        <form 
          onSubmit={form.handleSubmit(onSubmit)} 
          className="space-y-6"
          noValidate
          role="form"
          aria-label="Formular de contact pentru servicii contabilitate"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Numele complet *</FormLabel>
                <FormControl>
                  <Input placeholder="Introdu numele tău" {...field} />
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
                <FormLabel>Adresa de email *</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="nume@email.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Numărul de telefon</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="+40 7XX XXX XXX" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="service"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipul serviciului *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selectează serviciul" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="pfa">Contabilitate PFA</SelectItem>
                    <SelectItem value="srl">Contabilitate SRL</SelectItem>
                    <SelectItem value="fonduri-europene">Fonduri Europene</SelectItem>
                    <SelectItem value="ecommerce">Contabilitate eCommerce</SelectItem>
                    <SelectItem value="uber-bolt">Contabilitate Uber/Bolt</SelectItem>
                    <SelectItem value="consultanta">Consultanță Fiscală</SelectItem>
                    <SelectItem value="Modificare Registrul Comerțului">Modificare Registrul Comerțului</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mesajul tău</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Descrie-ne nevoile tale de contabilitate..."
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button 
            type="submit" 
            className="w-full bg-primary text-white hover:bg-primary/90"
            disabled={contactMutation.isPending}
          >
            {contactMutation.isPending ? "Se trimite..." : "Trimite cererea"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
