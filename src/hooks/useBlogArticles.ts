import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface BlogArticle {
  id: string;
  slug: string;
  image_url: string | null;
  date: string;
  author: string;
  title_es: string;
  title_en: string;
  excerpt_es: string;
  excerpt_en: string;
  content_es: string[];
  content_en: string[];
  published: boolean;
  created_at: string;
}

export const useBlogArticles = (limit?: number) => {
  return useQuery({
    queryKey: ['blog-articles', limit],
    queryFn: async () => {
      let query = (supabase as any)
        .from('blog_articles')
        .select('*')
        .eq('published', true)
        .order('date', { ascending: false });

      if (limit) query = query.limit(limit);

      const { data, error } = await query;
      if (error) throw error;
      return data as BlogArticle[];
    },
  });
};

export const useBlogArticle = (slug: string | undefined) => {
  return useQuery({
    queryKey: ['blog-article', slug],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('blog_articles')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single();
      if (error) throw error;
      return data as BlogArticle;
    },
    enabled: !!slug,
  });
};
