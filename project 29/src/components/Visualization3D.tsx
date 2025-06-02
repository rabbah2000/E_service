import React from 'react';

interface VisualizationProps {
  type: string;
  analysis: string;
}

const Visualization: React.FC<VisualizationProps> = ({ type, analysis }) => {
  // Couleurs selon le type d'analyse
  const getColors = () => {
    const colors = {
      interior: {
        primary: '#f0f0f0',
        secondary: '#8b4513',
        accent: '#4B0082'
      },
      garden: {
        primary: '#4a7c59',
        secondary: '#2d5a27',
        accent: '#ff69b4'
      },
      building: {
        primary: '#808080',
        secondary: '#a52a2a',
        accent: '#87CEEB'
      }
    };

    return colors[type as keyof typeof colors] || colors.interior;
  };

  const colors = getColors();

  // Fonction pour formater l'analyse
  const formatAnalysis = (text: string) => {
    if (!text) return [];
    
    // Diviser le texte en sections
    const sections = text.split('\n\n').filter(section => section.trim());
    
    return sections.map((section, index) => {
      // Vérifier si c'est un titre de section
      if (section.includes(':')) {
        const [title, content] = section.split(':');
        return (
          <div key={index} className="mb-4">
            <h4 className="font-semibold text-lg mb-2">{title.trim()}</h4>
            <p className="text-gray-700">{content.trim()}</p>
          </div>
        );
      }
      
      // Sinon, c'est un paragraphe normal
      return (
        <p key={index} className="mb-2 text-gray-700">
          {section.trim()}
        </p>
      );
    });
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      <div 
        className="h-48 w-full"
        style={{ backgroundColor: colors.primary }}
      >
        <div className="p-4 text-center">
          <h3 className="text-xl font-semibold mb-2">
            {type === 'interior' && 'Analyse d\'intérieur'}
            {type === 'garden' && 'Analyse de jardin'}
            {type === 'building' && 'Analyse de bâtiment'}
          </h3>
          <p className="text-sm text-gray-600">
            {type === 'interior' && 'Visualisation des recommandations pour votre espace intérieur'}
            {type === 'garden' && 'Visualisation des recommandations pour votre jardin'}
            {type === 'building' && 'Visualisation des recommandations pour votre bâtiment'}
          </p>
        </div>
      </div>
      
      <div className="p-6">
        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors.primary }}
            />
            <span className="text-sm font-medium">État actuel</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors.secondary }}
            />
            <span className="text-sm font-medium">Recommandations</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            <span className="text-sm font-medium">Résultats attendus</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-lg font-semibold mb-4">Analyse détaillée</h4>
          <div className="space-y-4">
            {formatAnalysis(analysis)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualization; 