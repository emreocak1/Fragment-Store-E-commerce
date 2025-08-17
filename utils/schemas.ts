import * as z from "zod";

export const productSchema = z.object({
  name: z.string()
    .min(2, {message: 'Name must be at least 2 characters.'})
    .max(100, {
      message: 'Name must be less than 100 characters.'
    }),
  company: z.string(),
  featured: z.coerce.boolean(),
  price: z.coerce.number().int().min(0, {message: 'Price must be a positive number.'}),
  description: z.string().refine(
    (description) => {
      const wordCount = description.split(' ').length
      return wordCount >= 10 && wordCount <= 1000
    },
    {
      message: 'Description must be between 10 and 1000 words.'
    }
  )
})

const validateImageFile = () => {
  const maxUploadSize = 1024 * 1024
  const acceptedFileTypes = ['image/']
  return z
    .instanceof(File)
    .refine((file) => {
      return !file || file.size <= maxUploadSize
    }, 'File size must be less than 1 MB')
    .refine((file) => {
      return (
        !file || acceptedFileTypes.some((type) => file.type.startsWith(type))
      )
    }, 'File must be an image')
}

export const imageSchema = z.object({
  image: validateImageFile()
})

export const validateWithZod = <T>(schema:z.ZodSchema<T>, data:unknown):T => {
  const result = schema.safeParse(data)

  if (!result.success) {
    const errors = result.error.issues.map(issue => issue.message)
    throw new Error(errors.join(", "))
  }

  return result.data
}

export const reviewScheme = z.object({
  productId: z.string().refine((value)=>value!=='',{message:'Product ID cannot be empty'}),
  authorName: z.string().refine((value)=>value!=='',{message:'Author name cannot be empty'}),
  authorImageUrl: z.string().refine((value)=>value!=='',{message:'Image URL cannot be empty'}),

  rating: z.coerce.number().int().min(1,{message:'Rating must be at least 1'}).max(5,{message:'Rating must be at most 5'}),

  comment: z.string().min(10,{message:'Rating comment must be longer than 10 characters'}).max(1000,{message:'Rating comment cannot be longer than 1000 characters'})
})