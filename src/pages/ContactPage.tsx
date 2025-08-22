import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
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

const ContactPage = () => {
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
      // Send form data to endpoint
      const formData = {
        ...data,
        timestamp: new Date().toISOString(),
        to: 'miguelarriaga@hotmail.com'
      };

      // In a real implementation, you would send this to your backend
      console.log('Sending form data:', formData);
      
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
      <div className="min-h-screen bg-maia-gradient relative overflow-hidden flex items-center justify-center px-6">
        {/* Animated floating balls */}
        <div className="floating-balls">
          <div className="floating-ball ball-1"></div>
          <div className="floating-ball ball-2"></div>
          <div className="floating-ball ball-3"></div>
          <div className="floating-ball ball-4"></div>
          <div className="floating-ball ball-5"></div>
          <div className="floating-ball ball-6"></div>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg mx-auto border border-gray-100 z-10 relative">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-maia-blue mb-2">¡Gracias!</h1>
              <p className="text-gray-600 text-lg">Te contactaremos en breve.</p>
            </div>
            <div className="space-y-4">
              <Button 
                onClick={() => setIsSubmitted(false)}
                className="bg-maia-blue hover:bg-maia-blue-dark text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300"
              >
                Enviar otro mensaje
              </Button>
              <Link to="/">
                <Button 
                  variant="outline"
                  className="w-full border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver al inicio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maia-gradient relative overflow-hidden">
      {/* Animated floating balls */}
      <div className="floating-balls">
        <div className="floating-ball ball-1"></div>
        <div className="floating-ball ball-2"></div>
        <div className="floating-ball ball-3"></div>
        <div className="floating-ball ball-4"></div>
        <div className="floating-ball ball-5"></div>
        <div className="floating-ball ball-6"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img
              src="/lovable-uploads/5950e532-4893-4880-bdb6-83898f6cb1e2.png"
              alt="MAIA Logo"
              className="w-32 h-32 object-contain"
            />
          </Link>
          <Link to="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Volver
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-maia-blue mb-4">
              Obtén tu Agente de IA
            </h1>
            <p className="text-xl text-gray-700">
              Completa el formulario y te contactaremos para una demo personalizada
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-2xl p-8 border border-gray-100">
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
                        <FormLabel className="text-gray-700 font-semibold text-base">
                          Nombre <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Tu nombre completo"
                            {...field}
                            className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors shadow-sm"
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
                        <FormLabel className="text-gray-700 font-semibold text-base">Web</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://tu-empresa.com"
                            {...field}
                            className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors shadow-sm"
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
                        <FormLabel className="text-gray-700 font-semibold text-base">
                          Email <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="tu@email.com"
                            {...field}
                            className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors shadow-sm"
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
                        <FormLabel className="text-gray-700 font-semibold text-base">Teléfono</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="+34 600 000 000"
                            {...field}
                            className="border-gray-200 focus:border-primary rounded-lg h-12 transition-colors shadow-sm"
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
                      <FormLabel className="text-gray-700 font-semibold text-base">Mensaje</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Cuéntanos sobre tu proyecto y cómo podemos ayudarte..."
                          className="border-gray-200 focus:border-primary rounded-lg min-h-[120px] resize-none transition-colors shadow-sm"
                          rows={4}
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
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-lg border border-gray-200 p-6 bg-gray-50/50 shadow-sm">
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
                  className="w-full bg-maia-blue hover:bg-maia-blue-dark text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] text-lg"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? 'Enviando...' : 'Enviar'}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;