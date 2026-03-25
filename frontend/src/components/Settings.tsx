import { useState, useEffect } from 'react';

interface SettingsData {
  systemPrompt: string;
  behavior: string;
  restrictions: string;
  context: string;
  model: string;
}

function Settings() {
  const [settings, setSettings] = useState<SettingsData>({
    systemPrompt: 'You are a helpful AI assistant.',
    behavior: 'Helpful and creative',
    restrictions: 'No sensitive topics',
    context: 'General knowledge',
    model: 'mistral'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const saveSettings = () => {
    localStorage.setItem('aiSettings', JSON.stringify(settings));
    alert('Settings saved!');
  };

  useEffect(() => {
    const saved = localStorage.getItem('aiSettings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="settings">
      <h2>Settings</h2>
      <form>
        <label>
          System Prompt:
          <textarea name="systemPrompt" value={settings.systemPrompt} onChange={handleChange} />
        </label>
        <label>
          Behavior:
          <input type="text" name="behavior" value={settings.behavior} onChange={handleChange} />
        </label>
        <label>
          Restrictions:
          <input type="text" name="restrictions" value={settings.restrictions} onChange={handleChange} />
        </label>
        <label>
          Context:
          <textarea name="context" value={settings.context} onChange={handleChange} />
        </label>
        <label>
          Model:
          <select name="model" value={settings.model} onChange={handleChange}>
            <option value="mistral">Mistral</option>
            <option value="llama3">Llama3</option>
          </select>
        </label>
        <button type="button" onClick={saveSettings}>Save</button>
      </form>
    </div>
  );
}

export default Settings;