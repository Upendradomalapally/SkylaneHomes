import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function getUserInfo() {
  const octokit = await getGitHubClient();
  const { data } = await octokit.rest.users.getAuthenticated();
  return data;
}

async function listRepositories() {
  const octokit = await getGitHubClient();
  const { data } = await octokit.rest.repos.listForAuthenticatedUser({
    sort: 'updated',
    per_page: 10
  });
  return data;
}

async function createRepository(name: string, description: string, isPrivate: boolean = false) {
  const octokit = await getGitHubClient();
  const { data } = await octokit.rest.repos.createForAuthenticatedUser({
    name,
    description,
    private: isPrivate,
    auto_init: false
  });
  return data;
}

async function main() {
  try {
    console.log('🔍 Checking GitHub connection...\n');
    
    const user = await getUserInfo();
    console.log(`✅ Connected to GitHub as: ${user.login}`);
    console.log(`📧 Email: ${user.email || 'Not public'}`);
    console.log(`👤 Name: ${user.name || 'Not set'}\n`);
    
    console.log('📚 Your recent repositories:');
    const repos = await listRepositories();
    
    if (repos.length === 0) {
      console.log('   No repositories found.\n');
    } else {
      repos.slice(0, 5).forEach((repo, i) => {
        console.log(`   ${i + 1}. ${repo.name} - ${repo.html_url}`);
      });
      console.log('');
    }
    
    console.log('─────────────────────────────────────────────────────');
    console.log('🎯 Ready to create "latitude17-skylane-homes" repository?\n');
    console.log('To create the repository, uncomment the following section in this file:');
    console.log('');
    console.log('// Uncomment to create repository:');
    console.log('// const newRepo = await createRepository(');
    console.log('//   "latitude17-skylane-homes",');
    console.log('//   "Luxury apartment website for Latitude17 by Skylane Homes",');
    console.log('//   false // set to true for private repo');
    console.log('// );');
    console.log('// console.log(`✅ Repository created: ${newRepo.html_url}`);');
    console.log('// console.log(`📋 Clone URL: ${newRepo.clone_url}`);');
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

main();
