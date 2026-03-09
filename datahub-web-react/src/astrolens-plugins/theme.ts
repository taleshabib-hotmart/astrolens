import themeV2 from '@conf/theme/themeV2';

const astrolensTheme = {
    ...themeV2,
    content: {
        ...themeV2.content,
        title: 'Astrolens',
        subtitle: 'Poc Astrolens',
        menu: {
            ...themeV2.content?.menu,
            items: [
                {
                    label: 'Astrolens Project',
                    path: 'https://docs.datahub.com',
                    shouldOpenInNewTab: true,
                    description: 'Explore Astrolens Project website',
                },
                {
                    label: 'Astrolens GitHub',
                    path: 'https://github.com/linkedin/datahub',
                    shouldOpenInNewTab: true,
                },
            ],
        },
    },
};

export default astrolensTheme;
