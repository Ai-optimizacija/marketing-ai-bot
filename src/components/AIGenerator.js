import { useState } from 'react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase';

export default function AIGenerator({ inputs }) {
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateContent = async () => {
    setIsLoading(true);
    try {
      const generatePost = httpsCallable(functions, 'generatePost');
      const result = await generatePost({
        description: inputs.description,
        language: inputs.language,
        platforms: inputs.platforms
      });
      setOutput(result.data.post);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-generator">
      <button onClick={generateContent} disabled={isLoading}>
        {isLoading ? 'Generating...' : 'Generate Posts'}
      </button>
      
      {output && (
        <div className="output">
          <h4>Generated Content:</h4>
          <pre>{output}</pre>
        </div>
      )}
    </div>
  );
}