// Facebook/Instagram
export const connectFacebook = () => {
    window.FB.login(response => {
      if (response.authResponse) {
        return response.authResponse.accessToken;
      }
    }, { scope: 'public_profile,instagram_basic' });
  };
  
  // TikTok
  export const connectTikTok = () => {
    window.location.href = `https://www.tiktok.com/auth/authorize?client_key=YOUR_KEY&redirect_uri=${window.location.origin}/tiktok-callback`;
  };