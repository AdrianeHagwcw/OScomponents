import { useState } from 'react'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const pages = {
    home: {
      title: 'What is an Operating System?',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            An Operating System (OS) is a software that manages hardware resources and provides common services for computer programs. It acts as an intermediary between users and computer hardware.
          </p>
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Key Functions:</h3>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li><strong>Resource Management:</strong> Manages CPU, memory, disk space, and other hardware</li>
            <li><strong>Process Management:</strong> Controls and schedules program execution</li>
            <li><strong>File Management:</strong> Handles file storage and retrieval</li>
            <li><strong>User Interface:</strong> Provides interaction between user and system</li>
            <li><strong>Security:</strong> Protects system and user data</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-4">
            Examples of operating systems include Windows, macOS, Linux, iOS, and Android.
          </p>
        </div>
      )
    },
    memory: {
      title: 'Memory Management',
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">RAM (Random Access Memory)</h3>
            <p className="text-gray-700 leading-relaxed">
              RAM is volatile memory that temporarily stores data and programs currently being used. It's much faster than disk storage but loses all data when powered off.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Paging</h3>
            <p className="text-gray-700 leading-relaxed">
              Paging is a memory management technique that divides physical memory into fixed-size blocks called pages. It allows for:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mt-3">
              <li>Virtual memory implementation</li>
              <li>Efficient memory utilization</li>
              <li>Separation of physical and logical memory</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Example Scenario</h3>
            <p className="text-gray-700 leading-relaxed">
              If a computer has 8GB of RAM and runs multiple applications totaling 12GB, paging allows the OS to move less-frequently used data to disk, freeing up RAM for active programs.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Memory Hierarchy</h3>
            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <svg viewBox="0 0 400 380" className="w-full" style={{minHeight: '400px'}}>
                {/* Registers */}
                <rect x="40" y="10" width="320" height="50" fill="#ff6b6b" rx="5"/>
                <text x="200" y="35" textAnchor="middle" fill="white" fontSize="15" fontWeight="bold">Registers (Fastest)</text>
                <text x="200" y="53" textAnchor="middle" fill="white" fontSize="11">~1 cycle</text>
                
                {/* Arrow 1 */}
                <line x1="200" y1="60" x2="200" y2="75" stroke="#999" strokeWidth="3"/>
                <polygon points="200,80 197,75 203,75" fill="#999"/>
                
                {/* Cache */}
                <rect x="40" y="80" width="320" height="50" fill="#4ecdc4" rx="5"/>
                <text x="200" y="105" textAnchor="middle" fill="white" fontSize="15" fontWeight="bold">L1/L2/L3 Cache</text>
                <text x="200" y="123" textAnchor="middle" fill="white" fontSize="11">~4-20 cycles</text>
                
                {/* Arrow 2 */}
                <line x1="200" y1="130" x2="200" y2="145" stroke="#999" strokeWidth="3"/>
                <polygon points="200,150 197,145 203,145" fill="#999"/>
                
                {/* RAM */}
                <rect x="40" y="150" width="320" height="50" fill="#45b7d1" rx="5"/>
                <text x="200" y="175" textAnchor="middle" fill="white" fontSize="15" fontWeight="bold">RAM (Main Memory)</text>
                <text x="200" y="193" textAnchor="middle" fill="white" fontSize="11">~100-300 cycles</text>
                
                {/* Arrow 3 */}
                <line x1="200" y1="200" x2="200" y2="215" stroke="#999" strokeWidth="3"/>
                <polygon points="200,220 197,215 203,215" fill="#999"/>
                
                {/* Disk */}
                <rect x="40" y="220" width="320" height="50" fill="#96ceb4" rx="5"/>
                <text x="200" y="245" textAnchor="middle" fill="white" fontSize="15" fontWeight="bold">Disk Storage (Slowest)</text>
                <text x="200" y="263" textAnchor="middle" fill="white" fontSize="11">~1-10 million cycles</text>
              </svg>
            </div>
          </div>
        </div>
      )
    },
    cpu: {
      title: 'CPU Management',
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Processes</h3>
            <p className="text-gray-700 leading-relaxed">
              A process is an instance of a program in execution. Each process has:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mt-3">
              <li>Process ID (PID)</li>
              <li>Memory space (heap, stack, code, data)</li>
              <li>File descriptors</li>
              <li>State (running, waiting, ready)</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Process States</h3>
            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <svg viewBox="0 0 650 280" className="w-full" style={{minHeight: '300px'}}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#333"/>
                  </marker>
                  <marker id="dasharrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#666"/>
                  </marker>
                </defs>
                
                {/* New */}
                <circle cx="70" cy="80" r="32" fill="#ffd93d" stroke="#333" strokeWidth="2"/>
                <text x="70" y="87" textAnchor="middle" fontSize="12" fontWeight="bold">New</text>
                
                {/* Arrow New to Ready */}
                <path d="M 102 80 L 128 80" stroke="#333" strokeWidth="2.5" fill="none" markerEnd="url(#arrowhead)"/>
                
                {/* Ready */}
                <circle cx="165" cy="80" r="32" fill="#6bcf7f" stroke="#333" strokeWidth="2"/>
                <text x="165" y="87" textAnchor="middle" fontSize="12" fontWeight="bold">Ready</text>
                
                {/* Arrow Ready to Running */}
                <path d="M 197 80 L 223 80" stroke="#333" strokeWidth="2.5" fill="none" markerEnd="url(#arrowhead)"/>
                
                {/* Running */}
                <circle cx="260" cy="80" r="32" fill="#ff6b6b" stroke="#333" strokeWidth="2"/>
                <text x="260" y="87" textAnchor="middle" fontSize="12" fontWeight="bold">Running</text>
                
                {/* Arrow Running to Waiting */}
                <path d="M 260 112 L 260 138" stroke="#333" strokeWidth="2.5" fill="none" markerEnd="url(#arrowhead)"/>
                
                {/* Waiting */}
                <circle cx="260" cy="175" r="32" fill="#ffa502" stroke="#333" strokeWidth="2"/>
                <text x="260" y="182" textAnchor="middle" fontSize="12" fontWeight="bold">Waiting</text>
                
                {/* Arrow Waiting back to Ready (curved) */}
                <path d="M 228 175 Q 100 200 165 112" stroke="#666" strokeWidth="2" fill="none" markerEnd="url(#dasharrow)" strokeDasharray="5,5"/>
                
                {/* Arrow Running to Terminated */}
                <path d="M 292 80 L 318 80" stroke="#333" strokeWidth="2.5" fill="none" markerEnd="url(#arrowhead)"/>
                
                {/* Terminated */}
                <circle cx="355" cy="80" r="32" fill="#a8dadc" stroke="#333" strokeWidth="2"/>
                <text x="355" y="87" textAnchor="middle" fontSize="12" fontWeight="bold">Terminated</text>
                
                {/* Legend */}
                <text x="50" y="250" fontSize="11" fill="#666">━━━ Main transition</text>
                <line x1="50" y1="242" x2="85" y2="242" stroke="#333" strokeWidth="2.5"/>
                <text x="280" y="250" fontSize="11" fill="#666">- - - Event-driven</text>
                <line x1="280" y1="242" x2="315" y2="242" stroke="#666" strokeWidth="2" strokeDasharray="5,5"/>
              </svg>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">CPU Scheduling</h3>
            <p className="text-gray-700 leading-relaxed">
              CPU scheduling determines which process gets CPU time. Common algorithms include:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-900 mb-2">FIFO (First In First Out)</h4>
                <div className="bg-white p-3 rounded font-mono text-sm text-gray-700">
                  <div className="bg-red-200 p-2 m-1 text-center">P1: 24</div>
                  <div className="bg-green-200 p-2 m-1 text-center">P2: 3</div>
                  <div className="bg-blue-200 p-2 m-1 text-center">P3: 3</div>
                </div>
                <p className="text-gray-600 text-xs mt-2">Simple but can cause starvation</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-bold text-green-900 mb-2">Round Robin (Time Slice = 4)</h4>
                <div className="bg-white p-3 rounded font-mono text-sm text-gray-700">
                  <div className="bg-red-200 p-2 m-1 text-center">P1: 4</div>
                  <div className="bg-green-200 p-2 m-1 text-center">P2: 3</div>
                  <div className="bg-blue-200 p-2 m-1 text-center">P3: 3</div>
                  <div className="bg-red-200 p-2 m-1 text-center">P1: 4</div>
                </div>
                <p className="text-gray-600 text-xs mt-2">Fair and avoids starvation</p>
              </div>
            </div>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mt-4">
              <li><strong>Priority Scheduling:</strong> Higher priority processes run first</li>
              <li><strong>Shortest Job First:</strong> Minimizes average waiting time</li>
            </ul>
          </div>
        </div>
      )
    },
    filesystem: {
      title: 'File System',
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Files</h3>
            <p className="text-gray-700 leading-relaxed">
              A file is a named collection of related data. Files can contain:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mt-3">
              <li>Text documents</li>
              <li>Programs/executables</li>
              <li>Images and media</li>
              <li>Configuration data</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">File System Structure</h3>
            <div className="bg-gray-50 p-6 rounded-lg mt-4 font-mono text-sm text-gray-700 overflow-x-auto">
              <div className="text-blue-600 font-bold">📁 /</div>
              <div className="ml-4">
                <div>📁 bin/</div>
                <div className="ml-4 text-gray-600">├── ls</div>
                <div className="ml-4 text-gray-600">├── cat</div>
                <div className="ml-4 text-gray-600">└── mv</div>
              </div>
              <div className="ml-4">
                <div>📁 home/</div>
                <div className="ml-4">
                  <div>📁 user/</div>
                  <div className="ml-4 text-gray-600">├── Documents/</div>
                  <div className="ml-4 text-gray-600">├── Pictures/</div>
                  <div className="ml-4 text-gray-600">└── file.txt</div>
                </div>
              </div>
              <div className="ml-4">
                <div>📁 etc/</div>
                <div className="ml-4 text-gray-600">├── config</div>
                <div className="ml-4 text-gray-600">└── passwd</div>
              </div>
              <div className="ml-4">
                <div>📁 var/</div>
                <div className="ml-4 text-gray-600">└── log/</div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Storage Comparison</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-orange-50 border-2 border-orange-300 p-4 rounded-lg">
                <h4 className="font-bold text-orange-900 mb-3">HDD</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><span className="font-semibold">Speed:</span> ~7200 RPM</p>
                  <p><span className="font-semibold">Access:</span> 5-10 ms</p>
                  <p><span className="font-semibold">Capacity:</span> 1-4 TB</p>
                  <p><span className="font-semibold">Cost:</span> Low</p>
                  <p className="text-xs mt-2">Mechanical, slower, reliable for archival</p>
                </div>
              </div>
              
              <div className="bg-cyan-50 border-2 border-cyan-300 p-4 rounded-lg">
                <h4 className="font-bold text-cyan-900 mb-3">SSD</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><span className="font-semibold">Speed:</span> ~550 MB/s</p>
                  <p><span className="font-semibold">Access:</span> 0.1 ms</p>
                  <p><span className="font-semibold">Capacity:</span> 256 GB - 2 TB</p>
                  <p><span className="font-semibold">Cost:</span> Medium</p>
                  <p className="text-xs mt-2">Solid state, fast, good durability</p>
                </div>
              </div>
              
              <div className="bg-purple-50 border-2 border-purple-300 p-4 rounded-lg">
                <h4 className="font-bold text-purple-900 mb-3">NVMe</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><span className="font-semibold">Speed:</span> ~3500+ MB/s</p>
                  <p><span className="font-semibold">Access:</span> 0.01 ms</p>
                  <p><span className="font-semibold">Capacity:</span> 256 GB - 2 TB</p>
                  <p><span className="font-semibold">Cost:</span> High</p>
                  <p className="text-xs mt-2">Ultra-fast, high performance, premium</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">File Attributes</h3>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <li>Name and extension</li>
              <li>Size in bytes</li>
              <li>Timestamps (created, modified, accessed)</li>
              <li>Permissions (read, write, execute)</li>
              <li>Owner information</li>
            </ul>
          </div>
        </div>
      )
    },
    conclusion: {
      title: 'Conclusion',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Operating Systems are fundamental to modern computing, providing essential services that enable users and applications to interact effectively with hardware.
          </p>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">Key Takeaways:</h3>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <li><strong>Memory Management:</strong> Efficiently allocates and manages system memory through techniques like paging</li>
              <li><strong>CPU Management:</strong> Schedules processes fairly and efficiently to maximize system performance</li>
              <li><strong>File System:</strong> Organizes and stores data in an accessible hierarchical structure</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 mb-3">The Future</h3>
            <p className="text-gray-700 leading-relaxed">
              As technology evolves, operating systems continue to adapt to new challenges:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mt-3">
              <li>Cloud computing and distributed systems</li>
              <li>Mobile and embedded systems</li>
              <li>Edge computing and IoT devices</li>
              <li>Quantum computing considerations</li>
            </ul>
          </div>
          
          <p className="text-gray-700 leading-relaxed mt-4">
            Understanding these core OS concepts is essential for anyone working in software development, system administration, or IT operations.
          </p>
        </div>
      )
    }
  }

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'memory', label: 'Memory' },
    { id: 'cpu', label: 'CPU' },
    { id: 'filesystem', label: 'File System' },
    { id: 'conclusion', label: 'Conclusion' }
  ]

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId)
    setIsMenuOpen(false)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-800 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-0 flex justify-between items-center">
          <h1 className="text-white text-2xl md:text-3xl font-bold py-4 whitespace-nowrap">OS Components</h1>
          
          {/* Hamburger Menu Button */}
          <button 
            className="lg:hidden flex flex-col gap-1.5 p-2 hover:bg-slate-700 rounded transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-2">
            {menuItems.map(item => (
              <li key={item.id}>
                <button
                  className={`px-4 py-4 font-medium transition-all border-b-4 ${
                    currentPage === item.id
                      ? 'border-blue-400 text-blue-400 bg-slate-700'
                      : 'border-transparent text-gray-300 hover:text-blue-400 hover:border-blue-400'
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96' : 'max-h-0'} bg-slate-700`}>
          <ul className="flex flex-col">
            {menuItems.map(item => (
              <li key={item.id}>
                <button
                  className={`w-full text-left px-4 py-3 font-medium transition-all border-l-4 ${
                    currentPage === item.id
                      ? 'border-blue-400 text-blue-400 bg-slate-600'
                      : 'border-transparent text-gray-300 hover:text-blue-400 hover:bg-slate-600'
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 md:py-10">
        <div className="bg-white rounded-lg shadow-md p-6 md:p-10 animate-fadeIn">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 pb-4 border-b-4 border-blue-400">
            {pages[currentPage].title}
          </h2>
          <div className="text-gray-700 leading-relaxed text-base md:text-lg">
            {pages[currentPage].content}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-gray-300 text-center py-6 px-4 mt-8">
        <p className="text-sm md:text-base">&copy; 2026 Operating System Components Guide. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
