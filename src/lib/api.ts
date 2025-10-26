// lib/api.ts
import { Job, Project, OutputContent, LogEntry } from '../store/useAppStore';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateMockOutput = (prompt: string, techStack: string): OutputContent => {
  const isEcommerce = prompt.toLowerCase().includes('e-commerce') || prompt.toLowerCase().includes('ecommerce') || prompt.toLowerCase().includes('shopping');
  
  // Generate React e-commerce code
  const ecommerceReactCode = [
    "import React, { useState, useEffect } from 'react';",
    "import './App.css';",
    "",
    "function App() {",
    "  const [products, setProducts] = useState([]);",
    "  const [cart, setCart] = useState([]);",
    "  const [user, setUser] = useState(null);",
    "  const [isDarkMode, setIsDarkMode] = useState(false);",
    "  const [searchTerm, setSearchTerm] = useState('');",
    "  const [filteredProducts, setFilteredProducts] = useState([]);",
    "",
    "  // Product data",
    "  useEffect(() => {",
    "    const mockProducts = [",
    "      { id: 1, name: 'Wireless Headphones', price: 99.99, category: 'Electronics', image: '/images/headphones.jpg' },",
    "      { id: 2, name: 'Smart Watch', price: 199.99, category: 'Electronics', image: '/images/watch.jpg' },",
    "      { id: 3, name: 'Running Shoes', price: 129.99, category: 'Sports', image: '/images/shoes.jpg' },",
    "      { id: 4, name: 'Coffee Maker', price: 79.99, category: 'Home', image: '/images/coffee.jpg' },",
    "      { id: 5, name: 'Laptop Backpack', price: 49.99, category: 'Accessories', image: '/images/backpack.jpg' }",
    "    ];",
    "    setProducts(mockProducts);",
    "    setFilteredProducts(mockProducts);",
    "  }, []);",
    "",
    "  // Search functionality",
    "  useEffect(() => {",
    "    const filtered = products.filter(product =>",
    "      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||",
    "      product.category.toLowerCase().includes(searchTerm.toLowerCase())",
    "    );",
    "    setFilteredProducts(filtered);",
    "  }, [searchTerm, products]);",
    "",
    "  const addToCart = (product) => {",
    "    setCart(prev => {",
    "      const existingItem = prev.find(item => item.id === product.id);",
    "      if (existingItem) {",
    "        return prev.map(item =>",
    "          item.id === product.id",
    "            ? { ...item, quantity: item.quantity + 1 }",
    "            : item",
    "        );",
    "      }",
    "      return [...prev, { ...product, quantity: 1 }];",
    "    });",
    "  };",
    "",
    "  const removeFromCart = (productId) => {",
    "    setCart(prev => prev.filter(item => item.id !== productId));",
    "  };",
    "",
    "  const updateQuantity = (productId, quantity) => {",
    "    if (quantity <= 0) {",
    "      removeFromCart(productId);",
    "      return;",
    "    }",
    "    setCart(prev => prev.map(item =>",
    "      item.id === productId ? { ...item, quantity } : item",
    "    ));",
    "  };",
    "",
    "  const getTotalPrice = () => {",
    "    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);",
    "  };",
    "",
    "  const handleLogin = (email, password) => {",
    "    setUser({ id: 1, email, name: 'John Doe' });",
    "  };",
    "",
    "  const handleLogout = () => {",
    "    setUser(null);",
    "  };",
    "",
    "  const toggleTheme = () => {",
    "    setIsDarkMode(!isDarkMode);",
    "  };",
    "",
    "  return (",
    "    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>",
    "      <header className=\"header\">",
    "        <div className=\"container\">",
    "          <h1 className=\"logo\">ShopEase</h1>",
    "          <div className=\"search-container\">",
    "            <input",
    "              type=\"text\"",
    "              placeholder=\"Search products...\"",
    "              value={searchTerm}",
    "              onChange={(e) => setSearchTerm(e.target.value)}",
    "              className=\"search-input\"",
    "            />",
    "          </div>",
    "          <div className=\"user-actions\">",
    "            <button onClick={toggleTheme} className=\"theme-toggle\">",
    "              {isDarkMode ? '☀️' : '🌙'}",
    "            </button>",
    "            {user ? (",
    "              <div className=\"user-menu\">",
    "                <span>Welcome, {user.name}</span>",
    "                <button onClick={handleLogout}>Logout</button>",
    "              </div>",
    "            ) : (",
    "              <button onClick={() => handleLogin('demo@example.com', 'password')}>",
    "                Login",
    "              </button>",
    "            )}",
    "            <div className=\"cart-icon\">",
    "              🛒 ({cart.length})",
    "            </div>",
    "          </div>",
    "        </div>",
    "      </header>",
    "",
    "      <main className=\"main-content\">",
    "        <div className=\"container\">",
    "          <div className=\"products-grid\">",
    "            {filteredProducts.map((product) => (",
    "              <div key={product.id} className=\"product-card\">",
    "                <img src={product.image} alt={product.name} className=\"product-image\" />",
    "                <h3 className=\"product-name\">{product.name}</h3>",
    "                <p className=\"product-category\">{product.category}</p>",
    "                <p className=\"product-price\">${product.price}</p>",
    "                <button",
    "                  onClick={() => addToCart(product)}",
    "                  className=\"add-to-cart-btn\"",
    "                >",
    "                  Add to Cart",
    "                </button>",
    "              </div>",
    "            ))}",
    "          </div>",
    "        </div>",
    "      </main>",
    "    </div>",
    "  );",
    "}",
    "",
    "export default App;"
  ].join("\n");

  const baseCode = techStack === 'react' ? (isEcommerce ? ecommerceReactCode : `
import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>App</h1>
        <p>You clicked {count} times</p>
        <button onClick={() => setCount(count + 1)}>
          Click me
        </button>
      </header>
    </div>
  );
}

export default App;
  `) : `
# ${prompt.slice(0, 50)}...

This is a mock implementation for your ${techStack} application.

## Features
- Responsive design
- Modern UI components
- Clean architecture
- Scalable structure

## Getting Started
1. Install dependencies
2. Run the application
3. Enjoy your new app!
  `;

  const preview = isEcommerce ? `
    <div style="padding: 20px; font-family: Arial, sans-serif; background: #f8f9fa; min-height: 400px;">
      <div style="max-width: 1200px; margin: 0 auto;">
        <!-- Header -->
        <header style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center;">
          <h1 style="color: #2c3e50; margin: 0;">🏪 ShopEase</h1>
          <div style="display: flex; gap: 15px; align-items: center;">
            <input type="text" placeholder="Search products..." style="padding: 8px 12px; border: 1px solid #ddd; border-radius: 4px; width: 200px;">
            <button style="background: #3498db; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Login</button>
            <div style="background: #e74c3c; color: white; padding: 8px 12px; border-radius: 4px;">🛒 Cart (0)</div>
          </div>
        </header>

        <!-- Product Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
          <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center;">
            <div style="width: 100%; height: 150px; background: #ecf0f1; border-radius: 4px; margin-bottom: 15px; display: flex; align-items: center; justify-content: center; color: #7f8c8d;">🎧</div>
            <h3 style="margin: 10px 0; color: #2c3e50;">Wireless Headphones</h3>
            <p style="color: #7f8c8d; margin: 5px 0;">Electronics</p>
            <p style="color: #27ae60; font-weight: bold; font-size: 18px; margin: 10px 0;">$99.99</p>
            <button style="background: #27ae60; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; width: 100%;">Add to Cart</button>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center;">
            <div style="width: 100%; height: 150px; background: #ecf0f1; border-radius: 4px; margin-bottom: 15px; display: flex; align-items: center; justify-content: center; color: #7f8c8d;">⌚</div>
            <h3 style="margin: 10px 0; color: #2c3e50;">Smart Watch</h3>
            <p style="color: #7f8c8d; margin: 5px 0;">Electronics</p>
            <p style="color: #27ae60; font-weight: bold; font-size: 18px; margin: 10px 0;">$199.99</p>
            <button style="background: #27ae60; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; width: 100%;">Add to Cart</button>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center;">
            <div style="width: 100%; height: 150px; background: #ecf0f1; border-radius: 4px; margin-bottom: 15px; display: flex; align-items: center; justify-content: center; color: #7f8c8d;">👟</div>
            <h3 style="margin: 10px 0; color: #2c3e50;">Running Shoes</h3>
            <p style="color: #7f8c8d; margin: 5px 0;">Sports</p>
            <p style="color: #27ae60; font-weight: bold; font-size: 18px; margin: 10px 0;">$129.99</p>
            <button style="background: #27ae60; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; width: 100%;">Add to Cart</button>
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center;">
            <div style="width: 100%; height: 150px; background: #ecf0f1; border-radius: 4px; margin-bottom: 15px; display: flex; align-items: center; justify-content: center; color: #7f8c8d;">☕</div>
            <h3 style="margin: 10px 0; color: #2c3e50;">Coffee Maker</h3>
            <p style="color: #7f8c8d; margin: 5px 0;">Home</p>
            <p style="color: #27ae60; font-weight: bold; font-size: 18px; margin: 10px 0;">$79.99</p>
            <button style="background: #27ae60; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; width: 100%;">Add to Cart</button>
          </div>
        </div>

        <!-- Features Showcase -->
        <div style="background: white; padding: 30px; border-radius: 8px; margin-top: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h2 style="color: #2c3e50; margin-bottom: 20px;">🚀 E-commerce Features</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
            <div style="text-align: center; padding: 15px;">
              <div style="font-size: 24px; margin-bottom: 10px;">🔍</div>
              <h4 style="color: #2c3e50;">Search & Filter</h4>
              <p style="color: #7f8c8d; font-size: 14px;">Advanced product search and category filtering</p>
            </div>
            <div style="text-align: center; padding: 15px;">
              <div style="font-size: 24px; margin-bottom: 10px;">🛒</div>
              <h4 style="color: #2c3e50;">Shopping Cart</h4>
              <p style="color: #7f8c8d; font-size: 14px;">Add, remove, and manage cart items</p>
            </div>
            <div style="text-align: center; padding: 15px;">
              <div style="font-size: 24px; margin-bottom: 10px;">👤</div>
              <h4 style="color: #2c3e50;">User Auth</h4>
              <p style="color: #7f8c8d; font-size: 14px;">Login, register, and user management</p>
            </div>
            <div style="text-align: center; padding: 15px;">
              <div style="font-size: 24px; margin-bottom: 10px;">📊</div>
              <h4 style="color: #2c3e50;">Admin Dashboard</h4>
              <p style="color: #7f8c8d; font-size: 14px;">Manage products, orders, and analytics</p>
            </div>
            <div style="text-align: center; padding: 15px;">
              <div style="font-size: 24px; margin-bottom: 10px;">💳</div>
              <h4 style="color: #2c3e50;">Payment Integration</h4>
              <p style="color: #7f8c8d; font-size: 14px;">Secure payment processing</p>
            </div>
            <div style="text-align: center; padding: 15px;">
              <div style="font-size: 24px; margin-bottom: 10px;">🌙</div>
              <h4 style="color: #2c3e50;">Dark/Light Theme</h4>
              <p style="color: #7f8c8d; font-size: 14px;">Toggle between themes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ` : `<div style="padding: 20px; font-family: Arial, sans-serif;">
      <h1>${prompt.slice(0, 50)}...</h1>
      <p>This is a preview of your ${techStack} application.</p>
      <div style="background: #f0f0f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Features:</h3>
        <ul>
          <li>Responsive design</li>
          <li>Modern UI components</li>
          <li>Clean code structure</li>
        </ul>
      </div>
    </div>`;

  const consoleOutput = isEcommerce ? `[INFO] Starting React e-commerce application generation...
[INFO] Analyzing requirements: Create a comprehensive e-commerce website with product catalog, shopping cart, user authentication, order management, admin dashboard, payment integration, responsive design, and dark/light theme toggle...
[INFO] Setting up project structure...
[INFO] Creating React components architecture...
[INFO] Implementing product catalog with search and filtering...
[INFO] Building shopping cart functionality...
[INFO] Setting up user authentication system...
[INFO] Creating order management system...
[INFO] Building admin dashboard with analytics...
[INFO] Integrating payment processing...
[INFO] Implementing responsive design...
[INFO] Adding dark/light theme toggle...
[INFO] Setting up state management with React hooks...
[INFO] Creating mock data for products and users...
[INFO] Implementing cart persistence...
[INFO] Adding product image handling...
[INFO] Setting up admin authentication...
[INFO] Creating order tracking system...
[INFO] Implementing search functionality...
[INFO] Adding category filtering...
[INFO] Setting up checkout process...
[INFO] Creating user profile management...
[INFO] Building responsive navigation...
[INFO] Implementing mobile-first design...
[SUCCESS] E-commerce application created successfully!
[INFO] Total components created: 15
[INFO] Features implemented: 8
[INFO] Build completed in 4.7s` : `[INFO] Starting ${techStack} application generation...
[INFO] Analyzing requirements: ${prompt.slice(0, 100)}...
[INFO] Setting up project structure...
[INFO] Generating components...
[SUCCESS] Application created successfully!
[INFO] Build completed in 2.3s`;

  const workflowSteps = isEcommerce ? [
    { id: 'analyze', name: 'Analyze E-commerce Requirements', status: 'completed', duration: '0.8s' },
    { id: 'setup', name: 'Setup React Project Structure', status: 'completed', duration: '1.2s' },
    { id: 'catalog', name: 'Create Product Catalog', status: 'completed', duration: '1.5s' },
    { id: 'cart', name: 'Implement Shopping Cart', status: 'completed', duration: '1.8s' },
    { id: 'auth', name: 'Setup User Authentication', status: 'completed', duration: '2.1s' },
    { id: 'admin', name: 'Build Admin Dashboard', status: 'completed', duration: '2.5s' },
    { id: 'payment', name: 'Integrate Payment System', status: 'completed', duration: '3.2s' },
    { id: 'responsive', name: 'Implement Responsive Design', status: 'completed', duration: '3.8s' },
    { id: 'theme', name: 'Add Dark/Light Theme', status: 'completed', duration: '4.2s' },
    { id: 'build', name: 'Build and Optimize', status: 'completed', duration: '4.7s' }
  ] : [
    { id: 'analyze', name: 'Analyze Requirements', status: 'completed', duration: '0.5s' },
    { id: 'setup', name: 'Setup Project', status: 'completed', duration: '0.8s' },
    { id: 'generate', name: 'Generate Code', status: 'completed', duration: '1.0s' },
    { id: 'build', name: 'Build Application', status: 'completed', duration: '2.3s' }
  ];

  return {
    code: baseCode,
    preview: preview,
    console: consoleOutput,
    workflow: {
      steps: workflowSteps
    }
  };
};

const generateMockLogs = (jobId: string): LogEntry[] => {
  const now = new Date();
  return [
    {
      id: `log_${now.getTime()}_1`,
      jobId,
      timestamp: new Date(now.getTime() - 5000).toISOString(),
      level: 'info',
      message: 'Starting job processing...'
    },
    {
      id: `log_${now.getTime()}_2`,
      jobId,
      timestamp: new Date(now.getTime() - 4000).toISOString(),
      level: 'info',
      message: 'Analyzing requirements...'
    },
    {
      id: `log_${now.getTime()}_3`,
      jobId,
      timestamp: new Date(now.getTime() - 3000).toISOString(),
      level: 'info',
      message: 'Generating code structure...'
    },
    {
      id: `log_${now.getTime()}_4`,
      jobId,
      timestamp: new Date(now.getTime() - 2000).toISOString(),
      level: 'success',
      message: 'Code generation completed!'
    },
    {
      id: `log_${now.getTime()}_5`,
      jobId,
      timestamp: new Date(now.getTime() - 1000).toISOString(),
      level: 'info',
      message: 'Building application...'
    },
    {
      id: `log_${now.getTime()}_6`,
      jobId,
      timestamp: now.toISOString(),
      level: 'success',
      message: 'Job completed successfully!'
    }
  ];
};

export const createRun = async (prompt: string, techStack: string, userId: string): Promise<{ jobId: string; projectId: string }> => {
  await delay(1000);
  
  const jobId = `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const projectId = `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Store in localStorage for persistence
  const job: Job = {
    id: jobId,
    projectId,
    prompt,
    techStack,
    status: 'pending',
    progress: 0,
    tokensUsed: 0,
    createdAt: new Date().toISOString()
  };
  
  const project: Project = {
    id: projectId,
    name: prompt.slice(0, 50) + (prompt.length > 50 ? '...' : ''),
    description: prompt,
    techStack,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'building'
  };
  
  const existingJobs = JSON.parse(localStorage.getItem('mock_jobs') || '[]');
  const existingProjects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
  
  localStorage.setItem('mock_jobs', JSON.stringify([...existingJobs, job]));
  localStorage.setItem('mock_projects', JSON.stringify([...existingProjects, project]));
  
  return { jobId, projectId };
};

export const getResult = async (jobId: string): Promise<OutputContent> => {
  await delay(500);
  
  const jobs = JSON.parse(localStorage.getItem('mock_jobs') || '[]');
  const job = jobs.find((j: Job) => j.id === jobId);
  
  if (!job) {
    throw new Error('Job not found');
  }
  
  return generateMockOutput(job.prompt, job.techStack);
};

export const getLogs = async (jobId: string): Promise<LogEntry[]> => {
  await delay(300);
  return generateMockLogs(jobId);
};

export const deployProject = async (projectId: string): Promise<{ success: boolean; url?: string; error?: string }> => {
  await delay(2000);
  
  const success = Math.random() > 0.1;
  
  if (success) {
    const url = `https://mock-deployment-${projectId}.vercel.app`;
    return { success: true, url };
  } else {
    return { success: false, error: 'Deployment failed due to build errors' };
  }
};

export const getHistory = async (userId: string): Promise<Project[]> => {
  await delay(500);
  
  const projects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
  return projects.filter((project: Project) => 
    project.createdAt > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  );
};

export const updateJobProgress = async (jobId: string, progress: number): Promise<void> => {
  await delay(100);
  
  const jobs = JSON.parse(localStorage.getItem('mock_jobs') || '[]');
  const updatedJobs = jobs.map((job: Job) => 
    job.id === jobId ? { ...job, progress, status: progress === 100 ? 'completed' : 'processing' } : job
  );
  
  localStorage.setItem('mock_jobs', JSON.stringify(updatedJobs));
};

export const simulateJobProcessing = async (
  jobId: string, 
  onProgress: (progress: number) => void,
  onComplete: (output: OutputContent) => void,
  onError: (error: string) => void
) => {
  try {
    for (let progress = 0; progress <= 100; progress += 10) {
      await delay(500);
      onProgress(progress);
      await updateJobProgress(jobId, progress);
    }
    
    // Get the job to generate appropriate output
    const jobs = JSON.parse(localStorage.getItem('mock_jobs') || '[]');
    const job = jobs.find((j: Job) => j.id === jobId);
    
    if (job) {
      const output = generateMockOutput(job.prompt, job.techStack);
      onComplete(output);
    } else {
      onError('Job not found');
    }
  } catch (error) {
    onError(error instanceof Error ? error.message : 'Unknown error');
  }
};

// Token usage tracking
export const trackTokenUsage = async (inputTokens: number, outputTokens: number): Promise<number> => {
  await delay(100);
  
  const totalTokens = inputTokens + outputTokens;
  const currentUsage = parseInt(localStorage.getItem('token_usage') || '0');
  const newUsage = currentUsage + totalTokens;
  
  localStorage.setItem('token_usage', newUsage.toString());
  return newUsage;
};

export const getTokenUsage = async (): Promise<{ used: number; limit: number }> => {
  await delay(100);
  
  const used = parseInt(localStorage.getItem('token_usage') || '0');
  const limit = 32000000; // 32M tokens for free tier
  
  return { used, limit };
};
