exports.generatePost = functions.https.onCall(async (data, context) => {
    if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Auth required');
  
    const prompts = data.platforms.map(platform => 
      `Generate a ${platform} post in ${data.language} about: ${data.description}. 
      Include platform-specific formatting and hashtags.`
    );
  
    const results = await Promise.all(
      prompts.map(prompt => 
        hf.textGeneration({
          model: 'mistralai/Mistral-7B-Instruct-v0.1',
          inputs: prompt,
          parameters: { max_length: 200 }
        })
      )
    );
  
    return { 
      post: results.map((r, i) => 
        `=== ${data.platforms[i].toUpperCase()} ===\n${r.generated_text}\n`
      ).join('\n') 
    };
  });