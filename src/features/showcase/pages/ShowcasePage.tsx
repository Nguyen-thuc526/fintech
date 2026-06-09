import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, DollarSign, Eye, Mail, Phone, Plus, Search, Settings, Trash2, User } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Form, FormField } from '@/components/form';
import { Button } from '@/components/ui/Button/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import {
   Modal,
   ModalBody,
   ModalClose,
   ModalContent,
   ModalDescription,
   ModalFooter,
   ModalHeader,
   ModalTitle,
   ModalTrigger,
} from '@/components/ui/Modal';
import { cn } from '@/lib/cn';

// Đặt ngoài component
const demoSchema = z.object({
   name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
   email: z.string().min(1, 'Email is required').email('Invalid email'),
   age: z
      .string()
      .min(1, 'Age is required')
      .regex(/^\d+$/, 'Age must be a number')
      .refine((val) => parseInt(val, 10) >= 18, 'Must be 18 or older')
      .refine((val) => parseInt(val, 10) <= 120, 'Age unrealistic'),
   website: z.string().url('Invalid URL').optional().or(z.literal('')),
   bio: z.string().max(200, 'Bio too long').optional(),
});

type DemoValues = z.infer<typeof demoSchema>;
function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
   return (
      <section className='rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden'>
         <header className='px-6 py-4 border-b border-gray-200 bg-gray-50'>
            <h2 className='text-base font-semibold text-gray-900'>{title}</h2>
            {description && <p className='mt-0.5 text-sm text-gray-500'>{description}</p>}
         </header>
         <div className='p-6'>{children}</div>
      </section>
   );
}

export function ShowcasePage() {
   const [controlledOpen, setControlledOpen] = useState(false);
   const demoForm = useForm<DemoValues>({
      resolver: zodResolver(demoSchema),
      defaultValues: {
         name: '',
         email: '',
         age: '18',
         website: '',
         bio: '',
      },
      mode: 'onBlur',
   });

   const handleDemoSubmit = (values: DemoValues) => {
      console.log('Form submitted:', values);
      alert(`Submitted!\n${JSON.stringify(values, null, 2)}`);
      demoForm.reset();
   };
   return (
      <div className='min-h-screen bg-gray-100 p-8'>
         <div className='max-w-4xl mx-auto space-y-6'>
            <div className='mb-2'>
               <h1 className='text-2xl font-bold text-gray-900'>Component Showcase</h1>
               <p className='text-sm text-gray-500 mt-1'>Button & Input components — all variants</p>
            </div>

            <Section title='Button — Variants' description='5 visual styles'>
               <div className='flex gap-2 flex-wrap'>
                  <Button>Primary</Button>
                  <Button variant='secondary'>Secondary</Button>
                  <Button variant='outline'>Outline</Button>
                  <Button variant='ghost'>Ghost</Button>
                  <Button variant='destructive'>Destructive</Button>
               </div>
            </Section>

            <Section title='Button — Sizes' description='sm / md / lg / icon'>
               <div className='flex gap-2 items-center flex-wrap'>
                  <Button size='sm'>Small</Button>
                  <Button size='md'>Medium</Button>
                  <Button size='lg'>Large</Button>
                  <Button size='icon' aria-label='Settings'>
                     <Settings className='h-4 w-4' />
                  </Button>
               </div>
            </Section>

            <Section title='Button — States & Icons' description='loading, disabled, with icons'>
               <div className='flex gap-2 flex-wrap'>
                  <Button loading>Saving...</Button>
                  <Button disabled>Disabled</Button>
                  <Button variant='destructive' leftIcon={<Trash2 className='h-4 w-4' />}>
                     Delete
                  </Button>
                  <Button leftIcon={<Plus className='h-4 w-4' />}>Add new</Button>
                  <Button rightIcon={<ArrowRight className='h-4 w-4' />}>Next</Button>
               </div>
            </Section>

            <Section title='Button — Full width'>
               <Button fullWidth>Submit</Button>
            </Section>

            <Section title='Button — onClick test'>
               <Button onClick={() => alert('clicked')}>Click me</Button>
            </Section>

            <Section title='Input — Step 2' description='label, helper text, error message, required, disabled, sizes'>
               <div className='space-y-4 max-w-md'>
                  <Input label='Email' placeholder='you@example.com' />
                  <Input label='Username' required placeholder='Choose a username' />
                  <Input label='Password' type='password' helperText='At least 8 characters' placeholder='••••••••' />
                  <Input label='Email' errorMessage='Please enter a valid email' defaultValue='not-an-email' />
                  <Input label='Phone' helperText='Format: +84 xxx xxx xxx' errorMessage='Phone number is required' />
                  <Input label='Country' size='lg' disabled defaultValue='Vietnam' helperText='Cannot change' />
                  <div className='flex gap-2 items-end'>
                     <Input label='Small' size='sm' placeholder='...' />
                     <Input label='Medium' size='md' placeholder='...' />
                     <Input label='Large' size='lg' placeholder='...' />
                  </div>
               </div>
            </Section>

            <Section title='Input — Step 3' description='prefix & suffix icons'>
               <div className='space-y-4 max-w-md'>
                  <Input
                     label='Email'
                     type='email'
                     prefixIcon={<Mail className='h-4 w-4' />}
                     placeholder='you@example.com'
                  />
                  <Input
                     label='Password'
                     type='password'
                     suffixIcon={<Eye className='h-4 w-4' />}
                     placeholder='••••••••'
                  />
                  <Input
                     label='Username'
                     prefixIcon={<User className='h-4 w-4' />}
                     suffixIcon={<Search className='h-4 w-4' />}
                     placeholder='Search user...'
                  />
                  <Input
                     label='Email'
                     prefixIcon={<Mail className='h-4 w-4' />}
                     errorMessage='Invalid email format'
                     defaultValue='not-an-email'
                  />
                  <Input
                     label='Phone'
                     prefixIcon={<Phone className='h-4 w-4' />}
                     disabled
                     defaultValue='+84 123 456 789'
                  />
                  <div className='flex gap-2 items-end'>
                     <Input size='sm' prefixIcon={<Search className='h-3.5 w-3.5' />} placeholder='Small' />
                     <Input size='md' prefixIcon={<Search className='h-4 w-4' />} placeholder='Medium' />
                     <Input size='lg' prefixIcon={<Search className='h-5 w-5' />} placeholder='Large' />
                  </div>
                  <Input
                     label='Amount'
                     type='number'
                     prefixIcon={<DollarSign className='h-4 w-4' />}
                     placeholder='0.00'
                     helperText='Enter the amount in USD'
                  />
               </div>
            </Section>

            <Section title='Input — Floating label' description='labelVariant="floating"'>
               <div className='space-y-6 max-w-md'>
                  <Input label='Email' labelVariant='floating' type='email' />
                  <Input label='Username' labelVariant='floating' defaultValue='hoanguyen' />
                  <Input label='Password' labelVariant='floating' type='password' required />
                  <Input
                     label='Email'
                     labelVariant='floating'
                     type='email'
                     errorMessage='Invalid email format'
                     defaultValue='not-email'
                  />
                  <Input label='Phone' labelVariant='floating' helperText="We'll send OTP to this number" />
                  <Input label='Country' labelVariant='floating' disabled defaultValue='Vietnam' />
               </div>
            </Section>
            <Section title='Modal' description='Uncontrolled and Controlled variants'>
               <Card>
                  <CardHeader>
                     <CardTitle>Modal — Uncontrolled (với Trigger)</CardTitle>
                     <CardDescription>Self-managed open state via Trigger</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <Modal>
                        <ModalTrigger asChild>
                           <Button>Open Modal</Button>
                        </ModalTrigger>
                        <ModalContent>
                           <ModalHeader>
                              <ModalTitle>Edit profile</ModalTitle>
                              <ModalDescription>
                                 Make changes to your profile here. Click save when done.
                              </ModalDescription>
                           </ModalHeader>
                           <ModalBody>
                              <div className='space-y-4'>
                                 <Input label='Name' defaultValue='Nguyen Hoa' />
                                 <Input label='Email' defaultValue='hoa@example.com' />
                              </div>
                           </ModalBody>
                           <ModalFooter>
                              <ModalClose asChild>
                                 <Button variant='ghost'>Cancel</Button>
                              </ModalClose>
                              <Button>Save changes</Button>
                           </ModalFooter>
                        </ModalContent>
                     </Modal>
                  </CardContent>
               </Card>

               <Card>
                  <CardHeader>
                     <CardTitle>Modal — Controlled (external state)</CardTitle>
                     <CardDescription>Open state managed by parent component</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <Button onClick={() => setControlledOpen(true)}>Open Controlled Modal</Button>
                     <Modal open={controlledOpen} onOpenChange={setControlledOpen}>
                        <ModalContent size='lg'>
                           <ModalHeader>
                              <ModalTitle>Controlled modal</ModalTitle>
                              <ModalDescription>This modal's state is managed externally.</ModalDescription>
                           </ModalHeader>
                           <ModalBody>
                              <p className='text-sm text-slate-600'>Notice no Trigger — opened by parent button.</p>
                           </ModalBody>
                           <ModalFooter>
                              <Button variant='ghost' onClick={() => setControlledOpen(false)}>
                                 Close
                              </Button>
                           </ModalFooter>
                        </ModalContent>
                     </Modal>
                  </CardContent>
               </Card>

               <Card>
                  <CardHeader>
                     <CardTitle>Modal — Sizes</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <div className='flex gap-2 flex-wrap'>
                        {(['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const).map((size) => (
                           <Modal key={size}>
                              <ModalTrigger asChild>
                                 <Button variant='outline'>Size {size}</Button>
                              </ModalTrigger>
                              <ModalContent size={size}>
                                 <ModalHeader>
                                    <ModalTitle>Size: {size}</ModalTitle>
                                 </ModalHeader>
                                 <ModalBody>
                                    <p>Modal with size variant "{size}".</p>
                                 </ModalBody>
                              </ModalContent>
                           </Modal>
                        ))}
                     </div>
                  </CardContent>
               </Card>

               <Card>
                  <CardHeader>
                     <CardTitle>Modal — Long content (scroll)</CardTitle>
                     <CardDescription>Body scrolls when content is too tall</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <Modal>
                        <ModalTrigger asChild>
                           <Button>Open Long Modal</Button>
                        </ModalTrigger>
                        <ModalContent>
                           <ModalHeader>
                              <ModalTitle>Terms & conditions</ModalTitle>
                           </ModalHeader>
                           <ModalBody>
                              <div className='space-y-4 text-sm text-slate-700'>
                                 {Array.from({ length: 20 }).map((_, i) => (
                                    // biome-ignore lint/suspicious/noArrayIndexKey: static list with no reorder
                                    <p key={i}>
                                       Section {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                       eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                                       veniam.
                                    </p>
                                 ))}
                              </div>
                           </ModalBody>
                           <ModalFooter>
                              <ModalClose asChild>
                                 <Button variant='ghost'>Decline</Button>
                              </ModalClose>
                              <Button>Accept</Button>
                           </ModalFooter>
                        </ModalContent>
                     </Modal>
                  </CardContent>
               </Card>
            </Section>
            <Section title='Form' description=' react-hook-form + Zod validation, integrated with Input component'>
               <Card>
                  <CardHeader>
                     <CardTitle>Form — Primitives demo</CardTitle>
                     <CardDescription>
                        react-hook-form + Zod validation, integrated with Input component
                     </CardDescription>
                  </CardHeader>
                  <CardContent>
                     <Form form={demoForm} onSubmit={handleDemoSubmit}>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5'>
                           {/* Row 1: Name + Email */}
                           <FormField name='name' label='Name' required>
                              <Input placeholder='Your full name' />
                           </FormField>

                           <FormField name='email' label='Email' required>
                              <Input type='email' placeholder='you@example.com' />
                           </FormField>

                           {/* Row 2: Age full row width của col 1, Website col 2 */}
                           <FormField name='age' label='Age' required helperText='Must be 18 or older'>
                              <Input type='number' placeholder='18' />
                           </FormField>

                           <FormField name='website' label='Website' helperText='Optional'>
                              <Input type='url' placeholder='https://example.com' />
                           </FormField>

                           {/* Row 3: Bio full width */}
                           <div className='md:col-span-2'>
                              <FormField name='bio' label='Bio' helperText='Tell us about yourself (max 200 chars)'>
                                 <Input placeholder='Software developer...' />
                              </FormField>
                           </div>
                        </div>

                        {/* Actions — border-top, right-aligned */}
                        <div className='flex items-center justify-between mt-6 pt-4 border-t border-slate-100'>
                           {/* Debug info — sang trái */}
                           <div className='flex items-center gap-3 text-xs text-slate-500'>
                              <span className='flex items-center gap-1'>
                                 <span
                                    className={cn(
                                       'h-1.5 w-1.5 rounded-full',
                                       demoForm.formState.isDirty ? 'bg-amber-500' : 'bg-slate-300',
                                    )}
                                 />
                                 {demoForm.formState.isDirty ? 'Modified' : 'Unchanged'}
                              </span>
                              <span className='flex items-center gap-1'>
                                 <span
                                    className={cn(
                                       'h-1.5 w-1.5 rounded-full',
                                       demoForm.formState.isValid ? 'bg-green-500' : 'bg-slate-300',
                                    )}
                                 />
                                 {demoForm.formState.isValid ? 'Valid' : 'Invalid'}
                              </span>
                           </div>

                           {/* Actions — sang phải */}
                           <div className='flex gap-2'>
                              <Button
                                 type='button'
                                 variant='ghost'
                                 onClick={() => demoForm.reset()}
                                 disabled={!demoForm.formState.isDirty}
                              >
                                 Reset
                              </Button>
                              <Button type='submit' disabled={!demoForm.formState.isValid}>
                                 Submit
                              </Button>
                           </div>
                        </div>
                     </Form>
                  </CardContent>
               </Card>
            </Section>
         </div>
      </div>
   );
}
