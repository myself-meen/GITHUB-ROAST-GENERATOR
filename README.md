# 🔥 GitHub Roast Generator 🔥

A fun and interactive web application that generates custom roasts based on GitHub user repositories. Enter any GitHub username and get a personalized, humorous roast based on their coding patterns, repository count, languages used, and more!

## Features

- 🔍 **Real-time GitHub API Integration** - Fetches user data and repositories
- 🎯 **Smart Analysis** - Analyzes repositories, languages, forks, and activity patterns
- 🔥 **Custom Roasts** - Generates personalized roasts based on:
  - Repository count (too few, too many, or just right)
  - Fork percentage (are they just copying code?)
  - Programming languages used
  - Test repositories
  - Hello World projects
  - Missing descriptions
  - Archived repositories
- 💅 **Beautiful UI** - Modern, responsive design with smooth animations
- 📱 **Mobile Friendly** - Works great on all devices

## How to Use

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - No installation or build process required!

2. **Enter a GitHub Username**
   - Type any GitHub username in the input field
   - Press Enter or click "Generate Roast"

3. **Get Roasted! 🔥**
   - The app will analyze their repositories
   - A custom roast will be generated based on their coding patterns
   - Enjoy the humor!

## How It Works

The roast generator:
1. Fetches user profile data from GitHub API
2. Retrieves all public repositories
3. Analyzes various patterns:
   - Total repository count
   - Fork vs. original repositories
   - Programming languages used
   - Repository names (test repos, hello world, etc.)
   - Missing descriptions
   - Archived repositories
4. Generates a custom roast combining multiple observations

## Examples of Roasts

- **Few Repos**: "With only 2 repos, you're like a developer who only commits on Fridays. Consistency? Never heard of it!"
- **Many Forks**: "Your repos are 80% forks. You're like a developer who only knows how to copy-paste. Originality? What's that?"
- **Single Language**: "You only code in JavaScript? That's like eating the same meal every day. Variety is the spice of life, my friend!"
- **Test Repos**: "Your repo names read like a test suite: 'test', 'testing', 'my-test'. Are you even shipping real projects?"

## Technical Details

- **Pure JavaScript** - No frameworks or dependencies
- **GitHub REST API** - Uses public API (no authentication required)
- **Responsive CSS** - Modern gradient design with animations
- **Error Handling** - Graceful error messages for invalid users

## Limitations

- GitHub API rate limits apply (60 requests/hour for unauthenticated requests)
- Only analyzes public repositories
- Fetches up to 100 repositories for performance

## Browser Support

Works on all modern browsers that support:
- ES6+ JavaScript
- Fetch API
- CSS Grid and Flexbox

## License

Feel free to use, modify, and share! This is a fun project for entertainment purposes.

## Contributing

Found a bug or want to add more roast templates? Feel free to contribute!

---

**Note**: This is a fun, lighthearted project. All roasts are generated in good humor and are not meant to be taken seriously! 😄

