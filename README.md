# Recipe Collection - Next.js App

A modern, responsive recipe collection application built with Next.js and designed to be hosted on Firebase Hosting as a static site.

## Features

- **Recipe Browsing**: Browse through a collection of recipes organized by categories
- **Search Functionality**: Search recipes by name, ingredients, or categories
- **Responsive Design**: Modern, mobile-friendly interface built with Tailwind CSS
- **Static Generation**: All pages are pre-rendered for optimal performance
- **Category Filtering**: View recipes by category (Desserts, Main Dishes, etc.)
- **Recipe Details**: Detailed view with ingredients and instructions
- **Firebase Hosting Ready**: Configured for static hosting on Firebase

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Firebase Hosting (Static Hosting)

## Project Structure

```
recipes/
├── components/          # Reusable React components
│   └── Layout.tsx      # Main layout component
├── data/               # Data handling
│   └── recipes.ts      # Recipe data processing functions
├── pages/              # Next.js pages
│   ├── index.tsx       # Home page
│   ├── categories.tsx  # Categories listing
│   ├── category/[name].tsx  # Category detail page
│   └── recipe/[id].tsx # Recipe detail page
├── styles/             # Global styles
│   └── globals.css     # Tailwind CSS and custom styles
├── types/              # TypeScript type definitions
│   └── recipe.ts       # Recipe data types
├── out/                # Static export directory (generated)
├── .firebase/          # Firebase cache and config (generated)
├── recipes.json        # Recipe data (your existing file)
├── firebase.json       # Firebase hosting configuration
├── .firebaserc         # Firebase project configuration
├── next.config.js      # Next.js configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
├── tsconfig.json       # TypeScript configuration
├── next-env.d.ts       # Next.js TypeScript definitions
├── package.json        # Dependencies and scripts
├── package-lock.json   # Locked dependencies
└── .gitignore          # Git ignore rules
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase CLI (for deployment)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This will create a static export in the `out/` directory that can be deployed to Firebase Hosting.

## Deployment to Firebase Hosting

### 1. Set up Firebase

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project**:
   ```bash
   firebase init hosting
   ```

4. **Configure Firebase**:
   - Select your Firebase project
   - Set public directory to `out`
   - Configure as single-page app: `No`
   - Set up automatic builds: `No`

### 2. Deploy the application

```bash
npm run deploy
```

This will build the project and deploy it to Firebase Hosting.

### 3. Access your application

Your application will be available at:
```
https://your-project-id.web.app
```

Or if you have a custom domain configured:
```
https://your-domain.com
```

## Configuration

### Custom Domain (Optional)

To use a custom domain with Firebase Hosting:

1. **Configure your domain** in Firebase Console
2. **Set up SSL certificates** (automatic with Firebase)
3. **Update DNS records** to point to Firebase

### Environment Variables

Create a `.env.local` file for any environment-specific configurations:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
FIREBASE_PROJECT_ID=your-firebase-project-id
```

**Note**: For deployment, you can either:
1. Set the `FIREBASE_PROJECT_ID` environment variable, or
2. Copy `.firebaserc.example` to `.firebaserc` and update the project ID

## Data Structure

The application uses your existing `recipes.json` file with the following structure:

```typescript
interface Recipe {
  Id: string | number;
  Name: string;
  CategoryName: string;
  Ingredients: Ingredient[];
  Instructions: string;
  Source?: string;
  Description?: string;
  Visible?: boolean;
  Favorite?: boolean;
}

interface Ingredient {
  Name: string;
  Amount: string;
}
```

## Performance Optimizations

- **Static Generation**: All pages are pre-rendered at build time
- **Image Optimization**: Configured for static export
- **Code Splitting**: Automatic code splitting by Next.js
- **CSS Optimization**: Tailwind CSS purged for production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Support

For questions or issues:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Firebase Hosting documentation](https://firebase.google.com/docs/hosting)
3. Open an issue in this repository 