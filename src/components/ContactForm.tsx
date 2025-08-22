import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const contactSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  website: z.string().url('Introduce una URL válida').optional().or(z.literal('')),
  email: z.string().min(1, 'El email es obligatorio').email('Introduce un email válido'),
  phone: z.string().optional(),
  message: z.string().optional(),
  gdprConsent: z.boolean().refine((value) => value === true, {
    message: 'Debes aceptar la política de privacidad',
  }),
  honeypot: z.string().optional(), // Anti-spam honeypot field
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      website: '',
      email: '',
      phone: '',
      message: '',
      gdprConsent: false,
      honeypot: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Check honeypot for spam
    if (data.honeypot) {
      return; // Silent fail for bots
    }

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSubmitted(true);
      toast({
        title: "¡Gracias!",
        description: "Te contactaremos en breve.",
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Ha ocurrido un error. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto border border-gray-100">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-maia-blue">¡Gracias!</h3>
          <p className="text-gray-600">Te contactaremos en breve.</p>
          <Button 
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="mt-4"
          >
            Enviar otro mensaje
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto border border-gray-100">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold text-maia-blue mb-2">
          Obtén tu Agente de IA
        </h3>
        <p className="text-gray-600">
          Completa el formulario y te contactaremos para una demo personalizada
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Honeypot field - hidden from users */}
          <input
            type="text"
            name="honeypot"
            style={{ display: 'none' }}
            {...form.register('honeypot')}
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700 font-semibold">
                    Nombre <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Tu nombre completo"
                      {...field}
                      className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700 font-semibold">Web</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://tu-empresa.com"
                      {...field}
                      className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700 font-semibold">
                    Email <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="tu@email.com"
                      {...field}
                      className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700 font-semibold">Teléfono</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="+34 600 000 000"
                      {...field}
                      className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 font-semibold">Mensaje</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Cuéntanos sobre tu proyecto y cómo podemos ayudarte..."
                    className="border-gray-200 focus:border-primary rounded-lg min-h-[100px] resize-none transition-colors"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500 text-sm" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gdprConsent"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-gray-200 p-4 bg-gray-50">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="mt-1"
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <Label className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                    Acepto la política de privacidad y el tratamiento de mis datos. <span className="text-red-500">*</span>
                  </Label>
                  <FormMessage className="text-red-500 text-sm" />
                </div>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size="lg"
            className="w-full bg-maia-blue hover:bg-maia-blue-dark text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? 'Enviando...' : 'Enviar'}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;