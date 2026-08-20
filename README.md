# JD Rubber Industries Website

Official Website for **JD Rubber Industries** in Hyderabad, India.
Tagline: **“STRONGER SEALS. BETTER FLOWS.”**

This website is a premium, lightweight, highly responsive static B2B platform. It is built strictly using **HTML5, CSS3, and Vanilla JavaScript**, ensuring maximum loading speed, SEO compatibility, and simple deployment to **GitHub → Vercel**.

---

## 🚀 Important Step: Copying Generated Image Assets

Due to local shell environment restrictions, image assets generated during creation must be copied manually from the App Data / Brain directory to your website workspace.

Please copy the following files:

### 1. Source Directory
```text
C:\Users\Vinay n Vivek\.gemini\antigravity\brain\8464c12a-3c5c-40ca-976e-d7da971cbe28\
```

### 2. Destination Directory
```text
C:\Users\Vinay n Vivek\Desktop\JD IND\assets\images\
```

### 3. File Copy Mapping
| Source File Name | Destination File Name | Description |
| :--- | :--- | :--- |
| `media__1787232744881.png` | `logo.png` | Official Company Logo |
| `hero_bg_1787233071598.png` | `hero_bg.png` | Hero Pipeline Connection Background |
| `product_gaskets_1787233091545.png` | `product_gaskets.png` | Rubber Flange Gasket Products |
| `product_joints_1787233110970.png` | `product_joints.png` | Pipeline Joining & Couplings |
| `product_custom_1787233128903.png` | `product_custom.png` | Custom-Size Rubber Sealing Solutions |

*(Note: If you run the site locally before copying, text placeholders or missing-image icons may appear. Copying these files completes the visual presentation.)*

---

## 🛠️ Local Testing

Since this website is completely static, you can open it directly:
1. Double-click `index.html` in your browser.
2. Alternatively, run a simple local web server:
   - Python: `python -m http.server 8000`
   - Node.js (via npx): `npx serve`
   - VS Code extension: "Live Server"

---

## 📬 Contact Form Backend Integration

The enquiry form uses a modular validation architecture in `js/script.js`.
To connect it to an email receiving service, open [js/script.js](file:///C:/Users/Vinay%20n%20Vivek/Desktop/JD%20IND/js/script.js) and locate the `FORM_CONFIG` block around line 115.

Configure it as follows:

```javascript
const FORM_CONFIG = {
    // Change to 'formspree', 'web3forms', or 'custom_api'
    INTEGRATION_MODE: 'static_demo', 
    
    // If 'formspree':
    FORMSPREE_ENDPOINT: 'https://formspree.io/f/your_form_id', 
    
    // If 'web3forms':
    WEB3FORMS_ACCESS_KEY: 'your_access_key_here',
    
    // If 'custom_api':
    CUSTOM_API_ENDPOINT: 'https://api.yourdomain.com/enquiry'
};
```

No changes are needed to the HTML form code itself.

---

## 🌐 Vercel Deployment

To deploy this project to Vercel:
1. Create a repository on **GitHub** and upload all files (preserving directory structure).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"Add New"** → **"Project"**.
4. Import your GitHub repository.
5. Vercel will automatically detect it as a static website. Leave the build settings blank.
6. Click **"Deploy"**. Your site will be live on a secure HTTPS domain in seconds!
