import React, { useState } from 'react';
import { Layers, Plus, Trash2, Command, HelpCircle, CheckCircle } from 'lucide-react';
import { CustomCommand, BotConfig } from '../types';

interface CustomCommandsProps {
  config: BotConfig | null;
  onUpdateCommands: (commands: CustomCommand[]) => Promise<void>;
}

export default function CustomCommands({ config, onUpdateCommands }: CustomCommandsProps) {
  const [trigger, setTrigger] = useState('');
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleAddCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!trigger.trim() || !response.trim()) {
      setError('Both trigger and response are required.');
      return;
    }

    // Standardize input trigger character of trailing/leading symbols
    const currentPrefix = config?.prefix || '/';
    const escapedPrefix = currentPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sanitizationPattern = new RegExp(`^[!/\\${escapedPrefix}]+`);
    const formattedTrigger = trigger.trim().toLowerCase().replace(sanitizationPattern, '');

    const currentCommands = config?.customCommands || [];
    if (currentCommands.some(cmd => cmd.trigger === formattedTrigger)) {
      setError(`The command "${currentPrefix}${formattedTrigger}" already exists.`);
      return;
    }

    const newCommand: CustomCommand = {
      trigger: formattedTrigger,
      response: response.trim(),
      count: 0
    };

    const updated = [...currentCommands, newCommand];
    await onUpdateCommands(updated);

    // Reset inputs
    setTrigger('');
    setResponse('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleDeleteCommand = async (triggerToDelete: string) => {
    const currentCommands = config?.customCommands || [];
    const updated = currentCommands.filter(cmd => cmd.trigger !== triggerToDelete);
    await onUpdateCommands(updated);
  };

  const commands = config?.customCommands || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="custom-commands-wrapper">
      {/* List of existing custom commands */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 shadow-xl" id="custom-commands-card">
          <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono mb-2">
            <Layers className="w-3.5 h-3.5 text-zinc-400" />
            <span>INTERACTIVE RESPONSE DICTIONARY</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-6">Registered Auto-Responses</h2>

          {commands.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-zinc-850 rounded-2xl bg-zinc-900/10" id="commands-empty-state">
              <Command className="w-10 h-10 text-zinc-600 mx-auto mb-3.5" />
              <h3 className="text-sm font-semibold text-white mb-1">No Custom triggers registered</h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-normal">
                Establish custom auto-responses. When users send these commands to your discord bot, it will immediately reply with your response text.
              </p>
            </div>
          ) : (
            <div className="space-y-3" id="commands-list">
              {commands.map((cmd) => (
                <div
                  key={cmd.trigger}
                  className="flex items-center justify-between p-4 bg-zinc-900 border border-zinc-850 rounded-xl hover:border-zinc-750 transition duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-850">
                      <span className="text-xs font-mono font-bold text-white">
                        {config?.prefix || '!'}{cmd.trigger}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-400 truncate max-w-md">{cmd.response}</p>
                      <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Response hits: {cmd.count || 0}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteCommand(cmd.trigger)}
                    className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition duration-200"
                    title="Remove response"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add command form */}
      <div>
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 shadow-xl" id="add-command-sidebar">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Create Custom Trigger</h3>

          <form onSubmit={handleAddCommand} className="space-y-4" id="add-command-form">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase">Trigger word</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500 font-mono text-sm">
                  {config?.prefix || '/'}
                </span>
                <input
                  type="text"
                  required
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  placeholder="e.g. youtube, website"
                  className="block w-full pl-7 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-600 transition font-mono"
                />
              </div>
              <p className="text-[9px] text-zinc-500 mt-1">Special symbols or spaces will be standardized.</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase">Bot Auto Response text</label>
              <textarea
                required
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Type the message your bot should reply with..."
                rows={4}
                className="block w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-600 transition resize-none"
              />
            </div>

            {error && (
              <p className="text-[11px] text-red-400 font-medium" id="command-error-message">
                {error}
              </p>
            )}

            {success && (
              <div className="flex items-center gap-1.5 text-[11px] text-green-400 font-semibold" id="command-success-message">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Trigger word added to database!</span>
              </div>
            )}

            <button
              type="submit"
              id="btn-add-command"
              className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-xs hover:bg-zinc-200 uppercase transition tracking-wider flex items-center justify-center gap-1.5 shadow-lg active:scale-95"
            >
              <Plus className="w-4 h-4 text-black" />
              <span>Register Trigger</span>
            </button>
          </form>
        </div>

        <div className="mt-5 bg-zinc-900/30 border border-zinc-850 rounded-xl p-4 flex gap-3 text-zinc-400">
          <HelpCircle className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
          <p className="text-[10px] leading-snug">
            Need command ideas? Try creating <code className="text-white">{config?.prefix || '/'}website</code> or <code className="text-white">{config?.prefix || '/'}contact</code>, or instructions for team members inside discord channels.
          </p>
        </div>
      </div>
    </div>
  );
}
