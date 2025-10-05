import { PlaceHolderImages } from './placeholder-images';

const user1Avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-1');
const user2Avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-2');
const user3Avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-3');
const user4Avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-4');
const user5Avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-5');

export const mockUsers = {
  '1': {
    id: '1',
    name: 'Jane Doe',
    avatarUrl: user1Avatar?.imageUrl,
    bio: 'Aspiring Full Stack Developer | React & Node.js enthusiast',
    skills: ['React', 'JavaScript', 'Node.js', 'UI/UX Design', 'Next.js'],
    endorsements: {
      'React': 5,
      'JavaScript': 4,
    }
  },
  '2': {
    id: '2',
    name: 'John Smith',
    avatarUrl: user2Avatar?.imageUrl,
    bio: 'Data Scientist passionate about machine learning and Python.',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Analysis'],
    endorsements: {
      'Python': 8,
      'Machine Learning': 6,
    }
  },
  '3': {
    id: '3',
    name: 'Alex Ray',
    avatarUrl: user3Avatar?.imageUrl,
    bio: 'Mobile Developer building beautiful apps for Android and iOS.',
    skills: ['Flutter', 'Dart', 'Firebase', 'Mobile Development'],
    endorsements: {}
  },
  '4': {
    id: '4',
    name: 'Sarah Chen',
    avatarUrl: user4Avatar?.imageUrl,
    bio: 'UX/UI Designer focused on creating intuitive user experiences.',
    skills: ['Figma', 'User Research', 'Prototyping', 'UI/UX Design'],
    endorsements: {}
  },
  '5': {
    id: '5',
    name: 'David Lee',
    avatarUrl: user5Avatar?.imageUrl,
    bio: 'Cloud Engineer specializing in AWS and DevOps.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    endorsements: {}
  },
};

export const currentUser = mockUsers['1'];

export const mockProjects = [
  {
    id: '1',
    title: 'AI-Powered Story Generator',
    description: 'A web application that uses generative AI to create short stories based on user prompts. We are looking for frontend developers and AI enthusiasts to join the team.',
    image: PlaceHolderImages.find(img => img.id === 'project-image-1'),
    tags: ['React', 'Python', 'GenAI', 'Beginner-Friendly'],
    owner: mockUsers['2'],
    members: [mockUsers['2'], mockUsers['4']],
    status: 'Recruiting',
  },
  {
    id: '2',
    title: 'Community Health Dashboard',
    description: 'A data visualization project to track and display public health metrics for local communities. Seeking data analysts and frontend developers with an interest in social impact.',
    image: PlaceHolderImages.find(img => img.id === 'project-image-2'),
    tags: ['Data Visualization', 'D3.js', 'JavaScript', 'Social Impact'],
    owner: mockUsers['4'],
    members: [mockUsers['4'], mockUsers['5']],
    status: 'In Progress',
  },
  {
    id: '3',
    title: 'Mobile Recipe Discovery App',
    description: 'A cross-platform mobile app for discovering and sharing recipes. Built with Flutter, this project is great for those looking to get into mobile development.',
    image: PlaceHolderImages.find(img => img.id === 'project-image-3'),
    tags: ['Flutter', 'Mobile Development', 'Firebase', 'UI/UX Design'],
    owner: mockUsers['3'],
    members: [mockUsers['3'], mockUsers['1'], mockUsers['4']],
    status: 'Completed',
  },
];

export const mockTasks = {
  '1': [ // Tasks for project 1
    { id: 't1', content: 'Setup basic React frontend structure', status: 'Done', assignee: mockUsers['4'] },
    { id: 't2', content: 'Develop API endpoint for AI model', status: 'In Progress', assignee: mockUsers['2'] },
    { id: 't3', content: 'Design the main user interface for story generation', status: 'In Progress', assignee: mockUsers['4'] },
    { id: 't4', content: 'Integrate frontend with the story generation API', status: 'To Do' },
    { id: 't5', content: 'Deploy application to a test environment', status: 'To Do' },
  ],
  '2': [],
  '3': [],
};

export const mockFiles = {
  '1': [ // Files for project 1
    { id: 'f1', name: 'Project_Brief.pdf', size: '1.2 MB', type: 'PDF', uploadedAt: '2024-05-10' },
    { id: 'f2', name: 'UI_Mockups_v1.fig', size: '15.7 MB', type: 'Figma', uploadedAt: '2024-05-12' },
    { id: 'f3', name: 'API_Specification.md', size: '25 KB', type: 'Markdown', uploadedAt: '2024-05-14' },
  ],
  '2': [],
  '3': [],
};


export const mockFeed = [
  {
    id: 'f1',
    user: mockUsers['3'],
    action: 'started a new project',
    target: 'Mobile Recipe Discovery App',
    timestamp: '2h ago',
  },
  {
    id: 'f2',
    user: mockUsers['2'],
    action: 'completed the roadmap',
    target: 'Python for Data Science',
    timestamp: '8h ago',
  },
  {
    id: 'f3',
    user: mockUsers['4'],
    action: 'is looking for collaborators for',
    target: 'Community Health Dashboard',
    timestamp: '1d ago',
  },
    {
    id: 'f4',
    user: mockUsers['5'],
    action: 'endorsed',
    target: 'John Smith for Python',
    timestamp: '2d ago',
  },
];

export const mockMasterRoadmaps = [
    {
        id: "rdm-1",
        title: "Web Developer",
        description: "From basics to advanced, become a job-ready web developer.",
        tags: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        icon: "Code",
    },
    {
        id: "rdm-2",
        title: "UI/UX Designer",
        description: "Master the art of creating beautiful and user-friendly digital products.",
        tags: ["Figma", "User Research", "Prototyping", "Design Systems"],
        icon: "PenTool",
    },
    {
        id: "rdm-3",
        title: "Data Scientist",
        description: "Learn to extract insights from data and build predictive models.",
        tags: ["Python", "SQL", "Machine Learning", "Statistics"],
        icon: "Database",
    },
    {
        id: "rdm-4",
        title: "Generative AI Engineer",
        description: "Dive into the world of LLMs and build cutting-edge AI applications.",
        tags: ["Python", "PyTorch", "LLMs", "GenAI"],
        icon: "BrainCircuit",
    }
]

export const activeRoadmap = {
  title: 'Full Stack Developer',
  progress: 60,
  currentStep: 'Learning about React Hooks',
}

export const userProjects = [
    {
        id: 'p1',
        title: 'Mobile Recipe Discovery App',
        role: 'Frontend Developer',
        status: 'Completed'
    },
    {
        id: 'p2',
        title: 'My Personal Portfolio',
        role: 'Owner',
        status: 'In Progress'
    }
]
