import { type ContactRequest, type InsertContactRequest, type BlogPost, type InsertBlogPost } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createContactRequest(contactRequest: InsertContactRequest): Promise<ContactRequest>;
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
}

export class MemStorage implements IStorage {
  private contactRequests: Map<string, ContactRequest>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.contactRequests = new Map();
    this.blogPosts = new Map();
    
    // Initialize with some blog posts
    this.initializeBlogPosts();
  }

  private initializeBlogPosts() {
    const posts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "Modificări Legislative în Contabilitate pentru 2025",
        slug: "modificari-legislative-contabilitate-2025",
        excerpt: "Descoperă principalele modificări legislative care afectează contabilitatea în 2025 și cum te pregătești pentru noile reglementări fiscale.",
        content: "# Modificări Legislative în Contabilitate pentru 2025\n\nAnnul 2025 aduce modificări importante în legislația fiscală și contabilă din România...",
        image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        publishedAt: new Date('2025-01-15'),
        createdAt: new Date('2025-01-15')
      },
      {
        id: randomUUID(),
        title: "Ghid Complet PFA: Contabilitate și Obligații Fiscale",
        slug: "ghid-pfa-contabilitate-obligatii-fiscale",
        excerpt: "Tot ce trebuie să știi despre contabilitatea PFA în 2025: declarații, termene și optimizarea fiscală pentru persoanele fizice autorizate.",
        content: "# Ghid Complet PFA: Contabilitate și Obligații Fiscale\n\nPersona fizică autorizată (PFA) este una dintre formele juridice...",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        publishedAt: new Date('2025-01-10'),
        createdAt: new Date('2025-01-10')
      },
      {
        id: randomUUID(),
        title: "Contabilitatea pentru Fonduri Europene: Ghid Practic",
        slug: "contabilitate-fonduri-europene-ghid-practic",
        excerpt: "Cum să gestionezi corect contabilitatea pentru proiectele cu fonduri europene: raportări, justificări și conformitate.",
        content: "# Contabilitatea pentru Fonduri Europene: Ghid Practic\n\nProiectele finanțate din fonduri europene necesită o abordare specială...",
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        publishedAt: new Date('2025-01-08'),
        createdAt: new Date('2025-01-08')
      }
    ];

    posts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });
  }

  async createContactRequest(insertContactRequest: InsertContactRequest): Promise<ContactRequest> {
    const id = randomUUID();
    const contactRequest: ContactRequest = {
      ...insertContactRequest,
      id,
      createdAt: new Date()
    };
    this.contactRequests.set(id, contactRequest);
    return contactRequest;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      b.publishedAt.getTime() - a.publishedAt.getTime()
    );
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = {
      ...insertBlogPost,
      id,
      createdAt: new Date(),
      publishedAt: insertBlogPost.publishedAt || new Date()
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }
}

export const storage = new MemStorage();
