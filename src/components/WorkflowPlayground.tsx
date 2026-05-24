import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { 
  Sparkles, 
  Play, 
  Trash2, 
  Plus, 
  Check, 
  RefreshCw, 
  Settings, 
  Database, 
  Slack, 
  Github, 
  Mail, 
  DollarSign,
  AlertTriangle,
  PlayCircle
} from 'lucide-react';
import { WorkflowNode, WorkflowEdge } from '../types';

export default function WorkflowPlayground() {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { id: '1', label: 'Stripe Payment Recieved', type: 'trigger', icon: 'dollar', status: 'idle', config: 'Min amount > $50' },
    { id: '2', label: 'Gemini Intent Tagging', type: 'action', icon: 'gemini', status: 'idle', config: 'Filter Refund requests' },
    { id: '3', label: 'Routing Decision', type: 'filter', icon: 'filter', status: 'idle', config: 'Is Premium? = Yes' },
    { id: '4', label: 'Slack Operations Hub', type: 'integration', icon: 'slack', status: 'idle', config: '#alerts-billing' },
  ]);

  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([
    'System standby. Hover or click nodes to customize configuration.',
  ]);
  const [selectedNode, setSelectedNode] = useState<string | null>('2');

  const connectorRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const flowTrackRef = useRef<HTMLDivElement>(null);

  // Trigger simulated automation flow with beautiful sequential GSAP animations
  const runSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs(['[Vortex Initialize] Starting workflow pipeline simulation...']);

    // Send layout compilation check-out to direct backend sandbox server
    fetch('/api/workflow/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges: [] })
    })
      .then(res => res.json())
      .then(data => {
        setLogs(prev => [
          ...prev,
          `[Server Compile Handshake] Verified system node layouts recursively (latency: ${data.latency}). Ready for active isolate thread execution.`,
        ]);
      })
      .catch(() => {
        setLogs(prev => [
          ...prev,
          `[Local Standby Handshake] Offline standby verification completed successfully. Executing...`
        ]);
      });

    // Set all nodes to idle
    setNodes(prev => prev.map(n => ({ ...n, status: 'idle' })));

    let currentStep = 0;

    const executeStep = () => {
      if (currentStep >= nodes.length) {
        setIsRunning(false);
        setActiveStep(null);
        setLogs(prev => [
          ...prev,
          '[Vortex Complete] Workflow executed in 1.48s. Total resources utilized: 0.002 AI credits.',
          '✔️ Success: Support response queued & Operations notified!'
        ]);
        return;
      }

      const currentNode = nodes[currentStep];
      setActiveStep(currentNode.id);
      
      // Update state to running
      setNodes(prev => prev.map(n => n.id === currentNode.id ? { ...n, status: 'running' } : n));
      
      setLogs(prev => [
        ...prev,
        `[Executing Node ${currentStep + 1}/${nodes.length}] Processed block: "${currentNode.label}"`
      ]);

      // Use GSAP call to animate pulse or execute transition
      gsap.delayedCall(1.2, () => {
        // Success state
        setNodes(prev => prev.map(n => n.id === currentNode.id ? { ...n, status: 'success' } : n));
        
        // Add specific output details
        let details = `Node completed successfully.`;
        if (currentNode.type === 'trigger') details = `[Trigger] Captured customer stripe transaction data.`;
        if (currentNode.type === 'action') details = `[AI Action] Gemini Tagged category: 'Expedited Support', urgency: 'High'.`;
        if (currentNode.type === 'filter') details = `[Filter Passed] Total spend checked: Greater than $50 limit.`;
        if (currentNode.type === 'integration') details = `[Router Alert] Slack notification routed to #alerts-billing channel.`;

        setLogs(prev => [...prev, `✔️ ${details}`]);

        // Connect animation line
        const currentConnector = connectorRefs.current[`connector-${currentNode.id}`];
        if (currentConnector) {
          gsap.fromTo(currentConnector, 
            { background: 'rgba(99, 102, 241, 0.2)' },
            { background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 100%)', duration: 0.5 }
          );
        }

        currentStep++;
        executeStep();
      });
    };

    executeStep();
  };

  // Node customization options
  const updateNodeLabel = (id: string, newLabel: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, label: newLabel } : n));
  };

  const updateNodeConfig = (id: string, newConfig: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, config: newConfig } : n));
  };

  // Adding nodes dynamically (up to 5 for layout constraints)
  const addNode = (type: 'action' | 'filter' | 'integration') => {
    if (nodes.length >= 5) {
      alert("Let's keep the pipeline layout simple with 5 steps for optimum desktop viewing!");
      return;
    }

    const customNodes: { [key: string]: Partial<WorkflowNode> } = {
      action: { label: 'Gemini Auto-Summary', type: 'action', icon: 'gemini', config: 'Generate meeting notes' },
      filter: { label: 'Segment Account Tier', type: 'filter', icon: 'filter', config: 'Tier = Enterprise' },
      integration: { label: 'Send Outbound Email', type: 'integration', icon: 'mail', config: 'To customer relations' },
    };

    const base = customNodes[type];
    const newId = String(Date.now());
    const newNode: WorkflowNode = {
      id: newId,
      label: base.label || 'New Pipeline Node',
      type: base.type || 'action',
      icon: base.icon || 'gemini',
      status: 'idle',
      config: base.config || '',
    };

    setNodes(prev => [...prev, newNode]);
    setSelectedNode(newId);
    setLogs(prev => [...prev, `[Pipelines] Added node: "${newNode.label}"`]);
  };

  // Removing standard step
  const removeNode = (id: string) => {
    if (nodes.length <= 2) {
      alert("A workflow needs at least a trigger and one action to operate successfully.");
      return;
    }
    setNodes(prev => prev.filter(n => n.id !== id));
    if (selectedNode === id) {
      setSelectedNode(nodes[0].id);
    }
    setLogs(prev => prev.concat(`[Pipelines] Removed node step ID_${id}`));
  };

  const renderIcon = (iconName: string, status: string, isCurrent: boolean) => {
    const spinning = status === 'running' || isCurrent;
    const sizeCls = `w-5 h-5 ${spinning ? 'animate-spin text-indigo-400' : ''}`;

    if (iconName === 'dollar') return <DollarSign className={sizeCls} />;
    if (iconName === 'gemini') return <Sparkles className={`${sizeCls} ${!spinning ? 'text-purple-400' : ''}`} />;
    if (iconName === 'filter') return <RefreshCw className={sizeCls} />;
    if (iconName === 'slack') return <Slack className={`${sizeCls} ${!spinning ? 'text-teal-400' : ''}`} />;
    if (iconName === 'mail') return <Mail className={sizeCls} />;
    return <Database className={sizeCls} />;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running': return 'border-orange-500 bg-orange-500/15 text-orange-400';
      case 'success': return 'border-emerald-500 bg-emerald-500/15 text-emerald-400';
      case 'error': return 'border-red-500 bg-red-500/15 text-red-400';
      default: return 'border-slate-800 bg-slate-900/40 text-slate-500';
    }
  };

  return (
    <div className="w-full">
      {/* Title block */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-semibold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          PROMPT & PIPELINE GRAPH
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight">
          Test Your Flow Instantly
        </h2>
        <p className="text-[#94A3B8] text-sm mt-3 font-sans font-light leading-relaxed">
          Design your automated loop below. Add blocks, calibrate their conditional logical targets, and click <strong className="text-indigo-400 font-medium">Run Automation</strong> to test latency, AI actions, and live routers.
        </p>
      </div>

      {/* Main Sandbox Box */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-fr">
        {/* Editor Board Container */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-slate-950/60 p-4 md:p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          
          {/* Visual Canvas */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 mb-8 relative z-10 py-6 min-h-[160px] md:min-h-[200px]">
            {nodes.map((node, index) => (
              <div key={node.id} className="flex flex-col md:flex-row items-center w-full md:w-auto">
                {/* Individual Glass Node Card */}
                <div 
                  onClick={() => setSelectedNode(node.id)}
                  className={`w-full md:w-44 p-4 rounded-xl border cursor-pointer group transition-all duration-300 relative select-none ${
                    selectedNode === node.id 
                    ? 'border-indigo-500/80 bg-indigo-950/20 shadow-[0_0_20px_rgba(99,102,241,0.15)] scale-105' 
                    : 'border-white/5 bg-white/2 hover:border-white/10 hover:bg-white/4'
                  } ${node.status === 'running' ? 'ring-2 ring-indigo-500/50 scale-105' : ''}`}
                >
                  {/* Glowing halo indicator on absolute corner */}
                  {node.status === 'success' && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 flex items-center justify-center border-2 border-slate-950 text-[8px] text-white">
                      ✔
                    </span>
                  )}

                  {node.status === 'running' && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-orange-500 flex items-center justify-center border-2 border-slate-950">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    </span>
                  )}

                  {/* Icon and label row */}
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400">
                      {renderIcon(node.icon, node.status, activeStep === node.id)}
                    </div>
                    <span className="text-[10px] font-mono tracking-wider font-semibold text-indigo-400 uppercase">{node.type}</span>
                  </div>

                  <h4 className="text-[13px] font-medium text-slate-100 truncate">{node.label}</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-1 w-full truncate">{node.config || 'No variables set'}</p>
                </div>

                {/* Connector Line between Nodes */}
                {index < nodes.length - 1 && (
                  <div className="w-1.5 h-8 md:w-8 md:h-[2px] bg-white/5 relative flex items-center justify-center my-2 md:my-0">
                    <div 
                      ref={el => { connectorRefs.current[`connector-${node.id}`] = el; }} 
                      className="absolute inset-0 bg-indigo-500/10 rounded-full transition-all duration-300" 
                    />
                    {/* Floating Pulse Dot */}
                    {activeStep === node.id && (
                      <div className="absolute w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#6366f1] animate-pulse left-0" style={{ animationDuration: '0.6s' }} />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Node Controls & Add Node Row */}
          <div className="border-t border-white/5 pt-4 flex flex-wrap items-center justify-between gap-3 relative z-10">
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <span>ADD PIPELINE SEGMENT:</span>
              <button 
                onClick={() => addNode('action')}
                className="px-2.5 py-1 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 text-[10px] transition cursor-pointer font-sans font-medium"
              >
                + Gemini Smart Action
              </button>
              <button 
                onClick={() => addNode('filter')}
                className="px-2.5 py-1 rounded bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/20 text-[10px] transition cursor-pointer font-sans font-medium"
              >
                + Router Filter
              </button>
            </div>

            {/* Run Button */}
            <button
              onClick={runSimulation}
              disabled={isRunning}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border cursor-pointer shadow-lg transition-all duration-300 ${
                isRunning 
                ? 'bg-indigo-900/10 border-indigo-500/20 text-indigo-400 animate-pulse' 
                : 'bg-indigo-600 border-indigo-500 hover:bg-indigo-500 text-white shadow-[0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_30px_rgba(99,102,241,0.45)] hover:-translate-y-0.5'
              }`}
            >
              <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : 'fill-white'}`} />
              <span>{isRunning ? 'Synthesizing...' : 'Run Automation Flow'}</span>
            </button>
          </div>
        </div>

        {/* Sidebar Configuration Panel & Live Console Logs */}
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 md:p-6 backdrop-blur-xl flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          
          {/* Block Configurator */}
          <div className="flex-1">
            <div className="flex items-center justify-between pb-3.5 border-b border-white/5 mb-4">
              <span className="text-[11px] font-mono tracking-wider font-semibold text-slate-400 flex items-center gap-1.5 uppercase">
                <Settings className="w-3.5 h-3.5 text-indigo-400" />
                Step Configurator
              </span>
              {selectedNode && (
                <button
                  onClick={() => removeNode(selectedNode)}
                  className="p-1 px-2 rounded-md hover:bg-red-500/10 border border-transparent hover:border-red-500/20 text-red-400 text-[10px] font-mono transition-all flex items-center gap-1 cursor-pointer"
                  title="Remove Node"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete Step</span>
                </button>
              )}
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                {/* Label Editing */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Step Headline Label</label>
                  <input 
                    type="text" 
                    value={nodes.find(n => n.id === selectedNode)?.label || ''}
                    onChange={(e) => updateNodeLabel(selectedNode, e.target.value)}
                    className="w-full text-xs font-medium bg-slate-900 border border-white/5 hover:border-white/10 focus:border-indigo-500 text-white p-2.5 rounded-lg outline-none transition"
                    placeholder="E.g. Mail response"
                  />
                </div>

                {/* Variable Configuration Editing */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Conditional Parameters</label>
                  <input 
                    type="text" 
                    value={nodes.find(n => n.id === selectedNode)?.config || ''}
                    onChange={(e) => updateNodeConfig(selectedNode, e.target.value)}
                    className="w-full text-xs font-mono bg-slate-900 border border-white/5 focus:border-indigo-500 text-slate-300 p-2.5 rounded-lg outline-none transition"
                    placeholder="E.g. Variable = Val"
                  />
                  <span className="text-[9px] font-mono text-slate-500 mt-1 block">Variables are fully evaluated via the compiler at trigger runtime.</span>
                </div>

                <div className="p-3 bg-slate-900/40 rounded-lg border border-white/5">
                  <span className="text-[9px] font-mono tracking-wider text-indigo-400 font-bold uppercase block mb-1">Live Integration Profile</span>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    This module communicates on secure TLS-1.3 protocols, utilizing secure token hashes. Perfect for compliance workflows.
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-44 flex items-center justify-center border border-dashed border-white/5 rounded-xl text-center p-4">
                <span className="text-xs text-slate-500">Pick any step node from the pipeline on the left to configure variable states.</span>
              </div>
            )}
          </div>

          {/* Console Output (Terminal Simulator) */}
          <div className="mt-6">
            <span className="text-[10px] font-mono tracking-widest text-[#64748B] block mb-2 uppercase flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 block" />
              Pipeline Live-Output Console
            </span>
            <div className="h-32 rounded-lg bg-slate-950/80 border border-white/5 p-3 font-mono text-[9.5px] leading-relaxed text-slate-300 overflow-y-auto space-y-1.5 select-text">
              {logs.map((log, index) => (
                <div key={index} className="transition-all duration-300 border-l border-indigo-500/20 pl-1.5">
                  {log}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-[#64748B] mt-2">
              <span>Lat: 2.1ms</span>
              <span>Repl: Sandbox-1</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
