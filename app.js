class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-4xl">Something went wrong</h1>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [selectedProject, setSelectedProject] = React.useState(null);
    const [dataLoaded, setDataLoaded] = React.useState(false);
    const [forceUpdate, setForceUpdate] = React.useState(0);
    const [showLoader, setShowLoader] = React.useState(() => {
      const hasVisited = sessionStorage.getItem('neurocrafts_visited');
      return !hasVisited;
    });

    const handleLoaderComplete = () => {
      sessionStorage.setItem('neurocrafts_visited', 'true');
      setShowLoader(false);
    };

  React.useEffect(() => {
    const loadData = async () => {
      try {
        console.log('Loading data from Supabase...');
        
        const [projects, gallery, blog, magnifyCards, transformations] = await Promise.all([
          window.fetchProjects(),
          window.fetchGallery(),
          window.fetchBlog(),
          window.fetchMagnifyCards(),
          window.fetchTransformations()
        ]);
        
        console.log('Data loaded from Supabase:', {
          projects: projects?.length,
          gallery: gallery?.length,
          blog: blog?.length,
          magnifyCards: magnifyCards?.length,
          transformations: transformations?.length
        });
        
        // Use Supabase data, fallback to static if empty
        window.projectsData = (projects && projects.length > 0) ? projects : (window.projectsData || []);
        window.galleryData = (gallery && gallery.length > 0) ? gallery : (window.galleryData || []);
        window.blogData = (blog && blog.length > 0) ? blog : (window.blogData || []);
        window.magnifyCardsData = (magnifyCards && magnifyCards.length > 0) ? magnifyCards : (window.magnifyCardsData || []);
        window.transformationsData = (transformations && transformations.length > 0) ? transformations : (window.transformationsData || []);
        
        setDataLoaded(true);
        setForceUpdate(prev => prev + 1);
      } catch (error) {
        console.error('Error loading data:', error);
        // Fallback to static data on error
        setDataLoaded(true);
      }
    };
    
    loadData();
    
    // Reload data when window regains focus
    const handleFocus = () => {
      loadData();
    };
    window.addEventListener('focus', handleFocus);
    
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

    if (!dataLoaded) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-2xl font-bold">LOADING...</div>
        </div>
      );
    }

    if (showLoader) {
      return <LoadingScreen onComplete={handleLoaderComplete} />;
    }

    return (
      <div data-name="app" data-file="app.js" key={forceUpdate}>
        <ScrollProgress />
        <MagnifyingGlass />
        <Navigation />
        <VideoHero />
        <ProjectsMarquee onProjectClick={setSelectedProject} key={`marquee-${forceUpdate}`} />
        <ManifestoSection />
        <WorkGrid onProjectClick={setSelectedProject} key={`work-${forceUpdate}`} />
        <BeforeAfterSection />
        <BlogSection key={`blog-${forceUpdate}`} />
        <ContactSection />
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />
        <TelegramCTA />
        <ExitIntentPopup />
        <BackToTop />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </ErrorBoundary>
);