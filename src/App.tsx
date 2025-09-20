import { useState, useCallback } from 'react';
import { ReactFlow, Background, MarkerType, useNodesState, useEdgesState, addEdge, Handle, Position } from '@xyflow/react';
import Dock from './Dock';

import '@xyflow/react/dist/style.css';

// Badge Icon Components
const IconBadge = ({ children, bgColor, borderColor }: { children: React.ReactNode, bgColor: string, borderColor: string }) => (
  <div style={{
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: bgColor,
    border: `2px solid ${borderColor}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  }}>
    {children}
  </div>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

// Node templates for different platforms
const nodeTemplates = {
  google: {
    icon: <GoogleIcon />,
    borderColor: '#4caf50',
    backgroundColor: '#e8f5e8',
    textColor: '#2e7d32',
    defaultTitle: 'Google Service',
    defaultDescription: 'Google platform'
  },
  facebook: {
    icon: <FacebookIcon />,
    borderColor: '#2196f3',
    backgroundColor: '#e3f2fd',
    textColor: '#1565c0',
    defaultTitle: 'Facebook Service',
    defaultDescription: 'Facebook platform'
  },
  instagram: {
    icon: <InstagramIcon />,
    borderColor: '#f44336',
    backgroundColor: '#ffebee',
    textColor: '#c62828',
    defaultTitle: 'Instagram Service',
    defaultDescription: 'Instagram platform'
  },
  x: {
    icon: <XIcon />,
    borderColor: '#ffeb3b',
    backgroundColor: '#fffde7',
    textColor: '#f57f17',
    defaultTitle: 'X Service',
    defaultDescription: 'X platform'
  }
};

// Delete Icon Component
const DeleteIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

// Custom Node Component with Delete Button
const CustomNode = ({ data, id }: { data: any, id: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (data.onDelete) {
      data.onDelete(id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (data.onEdit) {
      data.onEdit(id);
    }
  };

  return (
    <div
      className="custom-node"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleEdit}
      style={{
        position: 'relative',
        cursor: 'pointer',
        backgroundColor: data.template.backgroundColor,
        border: `2px dashed ${data.template.borderColor}`,
        padding: '16px',
        borderRadius: '12px',
        minWidth: '180px',
        minHeight: '80px'
      }}
    >
      {/* Delete Button - positioned at top-right corner of node */}
      {isHovered && (
        <button
          className="delete-button"
          onClick={handleDelete}
          style={{
            position: 'absolute',
            top: '-12px',
            right: '-12px',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: '#ff4444',
            border: '2px solid white',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#ff2222';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#ff4444';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <DeleteIcon />
        </button>
      )}

      {/* Node Content */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', textAlign: 'left' }}>
        <IconBadge bgColor="#ffffff" borderColor={data.template.borderColor}>
          {data.template.icon}
        </IconBadge>
        <div style={{ flex: 1 }}>
          <div style={{ 
            fontFamily: 'Georgia, "Times New Roman", Times, serif',
            fontWeight: '700', 
            fontSize: '16px', 
            color: data.template.textColor, 
            marginBottom: '4px' 
          }}>
            {data.title}
          </div>
          <div style={{ 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
            fontWeight: '600', 
            fontSize: '12px', 
            color: '#666', 
            lineHeight: '1.3' 
          }}>
            {data.description}
          </div>
        </div>
      </div>

      {/* Handles for connections - positioned at node borders */}
      <Handle
        type="target"
        position={Position.Top}
        style={{
          top: '-6px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#555',
          border: '2px solid white',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          zIndex: 100
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          bottom: '-6px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#555',
          border: '2px solid white',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          zIndex: 100
        }}
      />
      <Handle
        type="target"
        position={Position.Left}
        style={{
          left: '-6px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: '#555',
          border: '2px solid white',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          zIndex: 100
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{
          right: '-6px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: '#555',
          border: '2px solid white',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          zIndex: 100
        }}
      />
    </div>
  );
};

// Node types
const nodeTypes = {
  customNode: CustomNode,
};

const defaultNodes = [
  {
    id: 'A',
    position: { x: 20, y: 20 },
    data: {
      title: 'Google Business',
      description: 'Optimize your profile',
      platform: 'google'
    },
    style: {
      backgroundColor: '#e8f5e8',
      border: '2px dashed #4caf50',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
  {
    id: 'B',
    position: { x: 100, y: 200 },
    data: {
      title: 'Facebook Posts',
      description: 'Engaging content',
      platform: 'facebook'
    },
    style: {
      backgroundColor: '#e3f2fd',
      border: '2px dashed #2196f3',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
  {
    id: 'C',
    position: { x: 300, y: 20 },
    data: {
      title: 'Instagram Reels',
      description: 'Video content',
      platform: 'instagram'
    },
    style: {
      backgroundColor: '#ffebee',
      border: '2px dashed #f44336',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
  {
    id: 'D',
    position: { x: 300, y: 170 },
    data: {
      title: 'X Posts',
      description: 'Impactful tweets',
      platform: 'x'
    },
    style: {
      backgroundColor: '#fffde7',
      border: '2px dashed #ffeb3b',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
  {
    id: 'E',
    position: { x: 250, y: 300 },
    data: {
      title: 'Google Ads',
      description: 'Search campaigns',
      platform: 'google'
    },
    style: {
      backgroundColor: '#e8f5e8',
      border: '2px dashed #4caf50',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
  {
    id: 'F',
    position: { x: 250, y: 450 },
    data: {
      title: 'Facebook Ads',
      description: 'Targeted campaigns',
      platform: 'facebook'
    },
    style: {
      backgroundColor: '#e3f2fd',
      border: '2px dashed #2196f3',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
  {
    id: 'G',
    position: { x: 20, y: 450 },
    data: {
      title: 'Instagram Posts',
      description: 'Visual storytelling',
      platform: 'instagram'
    },
    style: {
      backgroundColor: '#ffebee',
      border: '2px dashed #f44336',
      padding: '16px',
      borderRadius: '12px',
      minWidth: '180px',
      minHeight: '80px'
    },
  },
];

const defaultEdges = [
  {
    id: 'A->B',
    source: 'A',
    target: 'B',
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
      color: '#4A90E2',
    },
    style: {
      strokeWidth: 2,
      stroke: '#4A90E2',
    },
  },
  {
    id: 'C->D',
    source: 'C',
    target: 'D',
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
      color: '#4A90E2',
    },
    style: {
      strokeWidth: 2,
      stroke: '#4A90E2',
    },
  },
  {
    id: 'D->E',
    source: 'D',
    target: 'E',
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
      color: '#4A90E2',
    },
    markerStart: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
      color: '#4A90E2',
      orient: 'auto-start-reverse',
    },
    style: {
      strokeWidth: 2,
      stroke: '#4A90E2',
    },
  },
  {
    id: 'E->F',
    source: 'E',
    target: 'F',
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
      color: '#4A90E2',
    },
    style: {
      strokeWidth: 2,
      stroke: '#4A90E2',
    },
  },
  {
    id: 'B->G',
    source: 'B',
    target: 'G',
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 20,
      height: 20,
      color: '#4A90E2',
    },
    style: {
      strokeWidth: 2,
      stroke: '#4A90E2',
    },
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [nodeToDelete, setNodeToDelete] = useState<string | null>(null);
  const [nodeForm, setNodeForm] = useState({
    title: '',
    description: '',
    platform: 'google'
  });

  // Handle delete request
  const handleDeleteRequest = useCallback((nodeId: string) => {
    setNodeToDelete(nodeId);
    setShowDeleteModal(true);
  }, []);

  // Handle edit request
  const handleEditRequest = useCallback((nodeId: string) => {
    setNodes((currentNodes) => {
      const node = currentNodes.find(n => n.id === nodeId);
      if (node) {
        setSelectedNode(node);
        setNodeForm({
          title: node.data.title || '',
          description: node.data.description || '',
          platform: node.data.platform || 'google'
        });
        setShowEditModal(true);
      }
      return currentNodes;
    });
  }, []);

  // Initialize nodes with custom node type and callbacks
  const initialNodes = defaultNodes.map(node => {
    const template = nodeTemplates[node.data.platform as keyof typeof nodeTemplates];
    return {
      ...node,
      type: 'customNode',
      style: {}, // Remove duplicate styling since it's handled in CustomNode component
      data: {
        ...node.data,
        template: template,
        onDelete: handleDeleteRequest,
        onEdit: handleEditRequest
      }
    };
  });

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(defaultEdges);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const onConnect = useCallback(
    (params: any) => {
      const newEdge = {
        ...params,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#4A90E2',
        },
        style: {
          strokeWidth: 2,
          stroke: '#4A90E2',
        },
      };
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [setEdges]
  );

  // Confirm delete
  const confirmDelete = () => {
    if (nodeToDelete) {
      setNodes((nds) => nds.filter((node) => node.id !== nodeToDelete));
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeToDelete && edge.target !== nodeToDelete));
    }
    setShowDeleteModal(false);
    setNodeToDelete(null);
  };

  // Add new node
  const addNewNode = () => {
    const template = nodeTemplates[nodeForm.platform as keyof typeof nodeTemplates];
    const newId = `node-${Date.now()}`;

    const newNode = {
      id: newId,
      type: 'customNode',
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        title: nodeForm.title,
        description: nodeForm.description,
        platform: nodeForm.platform,
        template: template,
        onDelete: handleDeleteRequest,
        onEdit: handleEditRequest
      },
      style: {
        backgroundColor: template.backgroundColor,
        border: `2px dashed ${template.borderColor}`,
        padding: '16px',
        borderRadius: '12px',
        minWidth: '180px',
        minHeight: '80px'
      }
    };

    setNodes((nds) => [...nds, newNode]);
    setShowAddModal(false);
    setNodeForm({ title: '', description: '', platform: 'google' });
  };

  // Edit existing node
  const editNode = () => {
    if (!selectedNode) return;

    const template = nodeTemplates[nodeForm.platform as keyof typeof nodeTemplates];

    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === selectedNode.id) {
          return {
            ...node,
            data: {
              ...node.data,
              title: nodeForm.title,
              description: nodeForm.description,
              platform: nodeForm.platform,
              template: template
            },
            style: {
              ...node.style,
              backgroundColor: template.backgroundColor,
              border: `2px dashed ${template.borderColor}`
            }
          };
        }
        return node;
      })
    );

    setShowEditModal(false);
    setSelectedNode(null);
    setNodeForm({ title: '', description: '', platform: 'google' });
  };

  // Dock items with icons and actions
  const dockItems = [
    {
      icon: <span style={{ fontSize: '18px' }}>➕</span>,
      label: 'Add',
      onClick: () => {
        setNodeForm({ title: '', description: '', platform: 'google' });
        setShowAddModal(true);
      }
    },
    {
      icon: <span style={{ fontSize: '18px' }}>🔄</span>,
      label: 'Refresh',
      onClick: () => {
        setNodes(initialNodes);
        setEdges(defaultEdges);
      }
    },
    {
      icon: <span style={{ fontSize: '18px' }}>💾</span>,
      label: 'Save',
      onClick: () => {
        console.log('Saving nodes:', nodes);
        console.log('Saving edges:', edges);
        alert('Flow saved!');
      }
    },
    {
      icon: <span style={{ fontSize: '18px' }}>👤</span>,
      label: 'Profile',
      onClick: () => alert('Profile!')
    }
  ];

  return (
    <div className="app-container">
      {/* Sticky Top Navigation */}
      <nav className="top-nav">
        <div className="nav-left">
          <button className="menu-toggle" onClick={toggleMenu}>
            ☰
          </button>
          <h1 className="app-title">Content Koala🐨</h1>
        </div>
        <div className="nav-right">
          <button className="nav-btn">Save</button>
          <button className="nav-btn">Deploy Agent</button>
          <button className="nav-btn">Agent Config</button>
          <button className="nav-btn">Agent Dashboard</button>
        </div>
      </nav>

      {/* Slide-out Left Menu */}
      <div className={`left-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h3>Tools</h3>
          <button className="close-menu" onClick={toggleMenu}>×</button>
        </div>
        <div className="menu-content">
          <div className="menu-section">
            <h4>Nodes</h4>
            <div className="menu-item">Default Node</div>
            <div className="menu-item">Custom Node</div>
            <div className="menu-item">Group Node</div>
          </div>
          <div className="menu-section">
            <h4>Edges</h4>
            <div className="menu-item">Straight Edge</div>
            <div className="menu-item">Bezier Edge</div>
            <div className="menu-item">Step Edge</div>
          </div>
          <div className="menu-section">
            <h4>Markers</h4>
            <div className="menu-item">Arrow</div>
            <div className="menu-item">Arrow Closed</div>
            <div className="menu-item">Custom Marker</div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && <div className="menu-overlay" onClick={toggleMenu}></div>}

      {/* Main Canvas Area */}
      <div className={`canvas-container ${isMenuOpen ? 'menu-open' : ''}`}>
        <svg style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <marker
              id="logo"
              viewBox="0 0 40 40"
              markerHeight={20}
              markerWidth={20}
              refX={20}
              refY={40}
            >
              <path
                d="M35 23H25C23.8954 23 23 23.8954 23 25V35C23 36.1046 23.8954 37 25 37H35C36.1046 37 37 36.1046 37 35V25C37 23.8954 36.1046 23 35 23Z"
                stroke="#1A192B"
                strokeWidth="2"
                fill="white"
              />
              <path
                d="M35 3H25C23.8954 3 23 3.89543 23 5V15C23 16.1046 23.8954 17 25 17H35C36.1046 17 37 16.1046 37 15V5C37 3.89543 36.1046 3 35 3Z"
                stroke="#FF0072"
                strokeWidth="2"
                fill="white"
              />
              <path
                d="M15 23H5C3.89543 23 3 23.8954 3 25V35C3 36.1046 3.89543 37 5 37H15C16.1046 37 17 36.1046 17 35V25C17 23.8954 16.1046 23 15 23Z"
                stroke="#1A192B"
                strokeWidth="2"
                fill="white"
              />
              <path
                d="M15 3H5C3.89543 3 3 3.89543 3 5V15C3 16.1046 3.89543 17 5 17H15C16.1046 17 17 16.1046 17 15V5C37 3.89543 16.1046 3 15 3Z"
                stroke="#1A192B"
                strokeWidth="2"
                fill="white"
              />
            </marker>
          </defs>
        </svg>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="react-flow-canvas"
        >
          <Background />
        </ReactFlow>
      </div>

      {/* Add Node Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Node</h3>
            <div className="form-group">
              <label>Platform:</label>
              <select
                value={nodeForm.platform}
                onChange={(e) => setNodeForm({ ...nodeForm, platform: e.target.value })}
              >
                <option value="google">Google</option>
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="x">X (Twitter)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={nodeForm.title}
                onChange={(e) => setNodeForm({ ...nodeForm, title: e.target.value })}
                placeholder="Enter node title"
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <input
                type="text"
                value={nodeForm.description}
                onChange={(e) => setNodeForm({ ...nodeForm, description: e.target.value })}
                placeholder="Enter node description"
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowAddModal(false)}>Cancel</button>
              <button onClick={addNewNode} disabled={!nodeForm.title}>Add Node</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Node Modal */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Node</h3>
            <div className="form-group">
              <label>Platform:</label>
              <select
                value={nodeForm.platform}
                onChange={(e) => setNodeForm({ ...nodeForm, platform: e.target.value })}
              >
                <option value="google">Google</option>
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="x">X (Twitter)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={nodeForm.title}
                onChange={(e) => setNodeForm({ ...nodeForm, title: e.target.value })}
                placeholder="Enter node title"
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <input
                type="text"
                value={nodeForm.description}
                onChange={(e) => setNodeForm({ ...nodeForm, description: e.target.value })}
                placeholder="Enter node description"
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowEditModal(false)}>Cancel</button>
              <button onClick={editNode} disabled={!nodeForm.title}>Update Node</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay" onClick={() => setShowDeleteModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Node</h3>
            <p style={{ margin: '16px 0', color: '#666', lineHeight: '1.5' }}>
              Are you sure you want to delete this node? This action cannot be undone and will also remove any connected edges.
            </p>
            <div className="modal-actions">
              <button onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button
                onClick={confirmDelete}
                style={{
                  background: '#dc2626',
                  color: 'white'
                }}
              >
                Delete Node
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Dock Toolbar */}
      <Dock
        items={dockItems}
        panelHeight={68}
        baseItemSize={50}
        magnification={70}
      />
    </div>
  );
}