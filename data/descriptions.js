// Define URLs in one place for easy management
export const urls = {
  loria: 'https://www.loria.fr/en/',
  centralesupelec: 'https://www.centralesupelec.fr/',
  nycu: 'https://www.nycu.edu.tw/',
  ipParis: 'https://www.ip-paris.fr/',
  salah: 'https://scholar.google.com/citations?user=JR5JJEjJsIwC&hl=en&oi=ao',
  vineeth: 'https://scholar.google.com/citations?hl=en&user=I42FdXUAAAAJ',
  toast: 'https://www.toast-dn.eu/home-page',
  marieSklodowskaCurie: 'https://marie-sklodowska-curie-actions.ec.europa.eu/actions/doctoral-networks',
  // Add more URLs here easily
  github: 'https://github.com/evanyeh5118',
  linkedin: 'https://www.linkedin.com/in/yu-yeh-163543198/',
  scholar: 'https://scholar.google.com/citations?user=AgPmc-cAAAAJ&hl=en',
  publications: '/publications/publications.html',
  cv: '/assets/files/cv.pdf'
};

// Helper function to get display names for links
function getDisplayName(key) {
    const names = {
      loria: 'LORIA',
      centralesupelec: 'CentraleSupélec',
      nycu: 'National Yang-Ming Chiao Tung University (NYCU)',
      ipParis: 'IP Paris',
      github: 'GitHub',
      salah: 'Salah Eddine Elayoubi',
      vineeth: 'Vineeth S Varma',
      toast: 'TOAST',
      marieSklodowskaCurie: 'Marie Skłodowska-Curie Actions',
      linkedin: 'LinkedIn',
      scholar: 'Google Scholar'
    };
    return names[key] || key;
  }

// Define description with placeholders
export const heroDescription =
  'I am a postdoctoral researcher from Taiwan, based at {loria} in Nancy, France. ' +
  'I completed my PhD at {centralesupelec}, Université Paris-Saclay, under the supervision of {salah} and co-supervision of {vineeth}. ' +
  'My doctoral research focused on the joint design of control and communication systems for the Tactile Internet over 5G and 6G networks.\n\n' +
  'I carried out my doctoral research as part of {toast}, a network supported by the {marieSklodowskaCurie} that trains PhD candidates across five European countries. ' +
  'The network brings together research in haptics, teleoperation, edge intelligence, networking, machine learning, and open-source testbed development.\n\n' +
  'My research explores how control and communication can be designed together to make networked systems more responsive, reliable, and efficient. ' +
  'I am also interested in using deep learning and reinforcement learning to address these challenges.';

// Homepage profile card content. Keep visible profile details here so they can
// be updated without editing the page markup.
export const heroProfile = {
  eyebrow: 'Goal-Oriented Communication - Optimized Control - Learning',
  name: 'Yu Yeh',
  title: 'Postdoctoral Researcher at LORIA',
  institution: 'Nancy, France',
  description: heroDescription,
  photo: {
    src: '/assets/images/profile_photo.jpg',
    alt: 'Portrait of Yu Yeh'
  },
  actions: [
    { id: 'heroPublications', label: 'View publications', href: urls.publications },
    { id: 'heroCv', label: 'View CV', href: urls.cv },
    { id: 'heroScholar', label: 'Google Scholar', href: urls.scholar }
  ]
};

// Function to render description with URLs
export function renderDescriptionWithUrls(elementId, description, urlMap) {
  const element = document.getElementById(elementId);
  if (element) {
    let renderedDescription = description;
    
    // Replace placeholders with actual links
    Object.entries(urlMap).forEach(([key, url]) => {
      const placeholder = `{${key}}`;
      const link = `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline">${getDisplayName(key)}</a>`;
      renderedDescription = renderedDescription.replace(placeholder, link);
    });
    
    element.innerHTML = renderedDescription;
  }
}

export function renderHeroProfile(profile = heroProfile) {
  const textFields = {
    heroEyebrow: profile.eyebrow,
    heroName: profile.name,
    heroTitle: profile.title,
    heroInstitution: profile.institution
  };

  Object.entries(textFields).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });

  const photo = document.getElementById('heroPhoto');
  if (photo) {
    photo.src = profile.photo.src;
    photo.alt = profile.photo.alt;
  }

  profile.actions.forEach((action) => {
    const link = document.getElementById(action.id);
    if (!link) return;
    link.textContent = action.label;
    link.href = action.href;
  });

  renderDescriptionWithUrls('heroDescription', profile.description, urls);
}
