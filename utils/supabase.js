/**
 * Supabase Client Configuration
 */

const SUPABASE_URL = 'https://iomlcyhwfvcudilxfpdn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvbWxjeWh3ZnZjdWRpbHhmcGRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNDM0NjEsImV4cCI6MjA3OTkxOTQ2MX0.70GudV2Wr5HPQlLaDH2I6-8RtQvVr1qNAASIlngGSas';

// Initialize Supabase client
let supabase = null;
try {
  if (window.supabase && window.supabase.createClient) {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('✓ Supabase client initialized');
  }
} catch (error) {
  console.error('Failed to initialize Supabase:', error);
}

/**
 * Fetch projects from Supabase
 */
const fetchProjects = async () => {
  if (!supabase) {
    console.error('Supabase client not initialized');
    return null;
  }
  
  try {
    const { data, error } = await supabase
      .from('project')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase projects error:', error.message || JSON.stringify(error));
      console.error('Error details:', error);
      return null;
    }
    
    // Map description to desc for frontend compatibility
    const mappedData = data?.map(p => ({
      ...p,
      desc: p.description
    })) || [];
    
    console.log('✓ Loaded', mappedData.length, 'projects from Supabase');
    return mappedData;
  } catch (error) {
    console.error('Failed to fetch projects:', error.message || error);
    return null;
  }
};

/**
 * Fetch gallery items from Supabase
 */
const fetchGallery = async () => {
  if (!supabase) {
    console.error('Supabase client not initialized');
    return null;
  }
  
  try {
    const { data, error } = await supabase
      .from('gallery_image')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase gallery error:', error.message || JSON.stringify(error));
      console.error('Error details:', error);
      return null;
    }
    
    console.log('✓ Loaded', data?.length || 0, 'gallery items from Supabase');
    return data || [];
  } catch (error) {
    console.error('Failed to fetch gallery:', error.message || error);
    return null;
  }
};

/**
 * Fetch blog posts from Supabase
 */
const fetchBlog = async () => {
  if (!supabase) {
    console.error('Supabase client not initialized');
    return null;
  }
  
  try {
    const { data, error } = await supabase
      .from('blog')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) {
      console.error('Supabase blog error:', error.message || JSON.stringify(error));
      console.error('Error details:', error);
      return null;
    }
    
    console.log('✓ Loaded', data?.length || 0, 'blog posts from Supabase');
    return data || [];
  } catch (error) {
    console.error('Failed to fetch blog:', error.message || error);
    return null;
  }
};

/**
 * Fetch magnify cards from Supabase
 */
const fetchMagnifyCards = async () => {
  if (!supabase) {
    console.error('Supabase client not initialized');
    return null;
  }
  
  try {
    const { data, error } = await supabase
      .from('magnify_card')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase magnify cards error:', error.message || JSON.stringify(error));
      console.error('Error details:', error);
      return null;
    }
    
    console.log('✓ Loaded', data?.length || 0, 'magnify cards from Supabase');
    return data || [];
  } catch (error) {
    console.error('Failed to fetch magnify cards:', error.message || error);
    return null;
  }
};

/**
 * Fetch transformations from Supabase
 */
const fetchTransformations = async () => {
  if (!supabase) {
    console.error('Supabase client not initialized');
    return null;
  }
  
  try {
    const { data, error } = await supabase
      .from('transformation')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase transformations error:', error.message || JSON.stringify(error));
      console.error('Error details:', error);
      return null;
    }
    
    console.log('✓ Loaded', data?.length || 0, 'transformations from Supabase');
    return data || [];
  } catch (error) {
    console.error('Failed to fetch transformations:', error.message || error);
    return null;
  }
};

// Export functions
window.supabaseClient = supabase;
window.fetchProjects = fetchProjects;
window.fetchGallery = fetchGallery;
window.fetchBlog = fetchBlog;
window.fetchMagnifyCards = fetchMagnifyCards;
window.fetchTransformations = fetchTransformations;
