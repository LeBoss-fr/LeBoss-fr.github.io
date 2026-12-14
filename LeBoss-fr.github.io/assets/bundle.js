/* @ds-bundle: {"format":4,"namespace":"Aluma","components":[{"name":"Logo"},{"name":"VoiceOrb"},{"name":"Backdrop"},{"name":"TranscriptBar"},{"name":"ToolRail"},{"name":"Widget"},{"name":"MapView"},{"name":"CoinFlip"},{"name":"DocReader"},{"name":"HomeView"},{"name":"MusicPlayer"},{"name":"Weather"},{"name":"Clock"},{"name":"AssistantScreen"},{"name":"MobileScreen"}]} */
(function () {
  'use strict';
  var uid = 0;
  /* L'oiseau d'Aluma : silhouette fournie par la marque, vectorisée dans une boîte 200 × 200 centrée sur (100,100). */
  var BIRD_D = 'M172.32,58.23C172.32,58.23 170.98,59.87 170.04,60.86C169.11,61.86 167.71,63.29 166.7,64.21C165.69,65.14 164.82,65.8 163.99,66.42C163.16,67.04 162.54,67.43 161.71,67.92C160.88,68.4 160.01,68.88 159.01,69.34C158,69.8 156.88,70.27 155.66,70.69C154.44,71.12 152.86,71.57 151.67,71.9C150.48,72.24 149.09,72.57 148.54,72.69C147.98,72.81 148.32,72.62 148.32,72.62C148.32,72.62 153.66,69.62 155.52,68.49C157.37,67.35 158.36,66.57 159.43,65.78C160.5,64.98 161.08,64.48 161.93,63.71C162.77,62.94 163.64,62.11 164.49,61.15C165.34,60.19 166.32,58.99 167.05,57.94C167.79,56.9 168.47,55.69 168.91,54.88C169.34,54.07 169.69,53.1 169.69,53.1C169.69,53.1 167.94,55.13 166.91,56.24C165.88,57.34 164.73,58.56 163.49,59.73C162.26,60.89 160.69,62.23 159.5,63.21C158.32,64.2 157.46,64.84 156.37,65.64C155.28,66.43 154.31,67.13 152.95,67.99C151.6,68.84 149.85,69.87 148.25,70.76C146.65,71.65 144.47,72.78 143.34,73.33C142.21,73.87 141.49,74.04 141.49,74.04C141.49,74.04 141.18,74.1 141.77,73.68C142.36,73.27 143.93,72.35 145.05,71.55C146.16,70.74 147.47,69.71 148.47,68.84C149.46,67.97 150.31,67.11 151.03,66.35C151.75,65.59 152.18,65.13 152.81,64.28C153.44,63.44 154.25,62.27 154.8,61.29C155.36,60.32 155.77,59.46 156.16,58.44C156.55,57.42 156.93,56.03 157.15,55.17C157.38,54.3 157.46,53.64 157.51,53.24C157.56,52.85 157.44,52.82 157.44,52.82C157.44,52.82 155.39,57.22 154.38,59.01C153.37,60.81 152.31,62.3 151.39,63.57C150.46,64.84 149.62,65.76 148.82,66.63C148.03,67.51 147.66,67.94 146.61,68.84C145.57,69.74 143.82,71.14 142.55,72.05C141.28,72.95 139.86,73.74 138.99,74.25C138.13,74.76 137.65,74.98 137.35,75.11C137.06,75.24 137.21,75.04 137.21,75.04C137.21,75.04 139.76,72.91 140.56,72.19C141.36,71.46 141.55,71.22 141.98,70.69C142.42,70.17 142.83,69.64 143.19,69.05C143.56,68.47 143.9,67.86 144.19,67.2C144.49,66.55 144.79,65.73 144.98,65.14C145.17,64.54 145.27,64.11 145.33,63.64C145.39,63.18 145.33,62.36 145.33,62.36C145.33,62.36 144.69,64.25 144.19,65.28C143.69,66.31 142.98,67.61 142.34,68.56C141.7,69.51 141.03,70.25 140.35,70.98C139.66,71.7 139.87,71.83 138.21,72.9C136.55,73.97 132.11,76.43 130.38,77.39C128.64,78.35 128.52,78.55 127.81,78.67C127.1,78.79 126.71,78.09 126.1,78.1C125.5,78.11 125.72,77.79 124.18,78.74C122.64,79.69 118.67,82.62 116.84,83.8C115.02,84.97 114.18,85.33 113.21,85.79C112.24,86.25 111.73,86.39 111,86.58C110.28,86.76 109.6,86.9 108.87,86.93C108.13,86.97 107.12,86.86 106.59,86.79C106.05,86.72 105.99,86.66 105.66,86.5C105.33,86.35 104.94,86.17 104.59,85.86C104.25,85.55 104.13,85.55 103.6,84.65C103.06,83.75 101.99,81.46 101.39,80.45C100.78,79.44 100.52,79.14 99.96,78.6C99.41,78.05 98.67,77.52 98.04,77.17C97.41,76.83 96.83,76.63 96.19,76.53C95.55,76.44 94.73,76.5 94.2,76.6C93.66,76.71 93.38,76.94 92.98,77.17C92.59,77.41 92.44,77.87 91.85,78.03C91.25,78.18 90.23,77.96 89.42,78.1C88.62,78.24 87,78.88 87,78.88C87,78.88 88.34,79.14 88.93,79.31C89.51,79.48 90.09,79.69 90.49,79.88C90.9,80.07 91.09,80.21 91.35,80.45C91.61,80.69 91.83,80.92 92.06,81.3C92.28,81.68 92.59,82.1 92.7,82.73C92.81,83.36 92.75,84.58 92.7,85.08C92.65,85.58 92.56,85.52 92.42,85.72C92.27,85.92 92.2,86.09 91.85,86.29C91.49,86.49 90.84,86.81 90.28,86.93C89.72,87.05 89.16,87.06 88.5,87C87.83,86.94 87.04,86.79 86.29,86.58C85.54,86.36 84.89,86.15 84.01,85.72C83.13,85.29 82.73,85.17 81.02,84.01C79.31,82.85 75.19,79.71 73.76,78.74C72.32,77.77 72.73,78.27 72.4,78.17C72.07,78.08 72.01,78.11 71.76,78.17C71.51,78.23 71.18,78.5 70.91,78.53C70.63,78.55 70.91,78.69 70.12,78.31C69.34,77.93 67.43,76.98 66.21,76.25C64.98,75.51 63.81,74.72 62.79,73.9C61.77,73.08 60.82,72.14 60.08,71.33C59.35,70.53 58.91,69.91 58.37,69.05C57.84,68.2 57.34,67.27 56.88,66.21C56.41,65.14 55.59,62.65 55.59,62.65C55.59,62.65 55.52,63.26 55.59,63.86C55.67,64.45 55.72,65.28 56.02,66.21C56.32,67.13 56.86,68.49 57.37,69.41C57.89,70.34 58.19,70.81 59.08,71.76C59.97,72.71 62.72,75.11 62.72,75.11C62.72,75.11 62.82,75.27 62.57,75.18C62.32,75.08 61.81,74.87 61.22,74.54C60.63,74.21 59.81,73.74 59.01,73.19C58.22,72.63 57.39,72.02 56.45,71.19C55.51,70.36 54.17,69.02 53.39,68.2C52.6,67.38 52.42,67.17 51.75,66.28C51.07,65.39 50.02,63.9 49.33,62.86C48.64,61.81 48.45,61.67 47.62,60.01C46.79,58.35 44.34,52.89 44.34,52.89C44.34,52.89 44.22,53.41 44.34,54.17C44.46,54.93 44.76,56.41 45.05,57.45C45.35,58.48 45.67,59.37 46.12,60.37C46.57,61.36 47.14,62.44 47.76,63.43C48.38,64.41 49.11,65.4 49.83,66.28C50.54,67.16 51.31,67.96 52.03,68.7C52.76,69.43 53.15,69.85 54.17,70.69C55.19,71.54 57.48,73.21 58.16,73.76C58.83,74.3 58.23,73.97 58.23,73.97C58.23,73.97 56.81,73.35 55.74,72.76C54.67,72.16 53.15,71.26 51.82,70.41C50.49,69.55 49.07,68.58 47.76,67.63C46.45,66.68 45.42,65.91 43.99,64.71C42.55,63.51 41.15,62.41 39.14,60.44C37.14,58.47 31.95,52.89 31.95,52.89C31.95,52.89 32.7,54.67 33.16,55.52C33.62,56.38 34.12,57.16 34.73,58.02C35.33,58.87 36.06,59.81 36.79,60.65C37.53,61.49 38.29,62.28 39.14,63.07C40,63.87 40.9,64.63 41.92,65.42C42.94,66.22 43.56,66.72 45.27,67.84C46.98,68.97 52.18,72.19 52.18,72.19C52.18,72.19 53.27,72.76 51.96,72.26C50.66,71.76 46.62,70.24 44.34,69.2C42.06,68.15 40.12,67.11 38.29,65.99C36.46,64.88 34.96,63.82 33.37,62.5C31.78,61.19 28.74,58.09 28.74,58.09C28.74,58.09 29.18,59.19 29.6,59.87C30.01,60.54 30.73,61.51 31.24,62.15C31.75,62.79 31.98,63.06 32.66,63.71C33.34,64.37 33.97,65.07 35.3,66.06C36.63,67.06 38.76,68.6 40.64,69.7C42.51,70.79 46.55,72.62 46.55,72.62C46.55,72.62 47.29,72.85 46.26,72.69C45.24,72.52 42.17,72.01 40.42,71.62C38.68,71.23 37.2,70.82 35.8,70.34C34.39,69.85 33.39,69.45 32.02,68.7C30.66,67.95 27.6,65.85 27.6,65.85C27.6,65.85 28.85,67.76 29.46,68.49C30.06,69.21 30.52,69.61 31.24,70.19C31.95,70.78 32.82,71.44 33.73,71.97C34.64,72.51 35.81,73.03 36.72,73.4C37.63,73.77 38.28,73.93 39.21,74.18C40.15,74.43 42.35,74.89 42.35,74.89C42.35,74.89 42.99,75 41.64,75.04C40.28,75.07 35.74,75.13 34.23,75.11C32.72,75.08 33.36,75.08 32.59,74.89C31.82,74.7 29.6,73.97 29.6,73.97C29.6,73.97 30.39,75.01 30.88,75.46C31.37,75.92 31.71,76.25 32.52,76.68C33.33,77.1 34.73,77.71 35.72,78.03C36.72,78.35 37.35,78.47 38.5,78.6C39.65,78.73 40.97,78.78 42.63,78.81C44.29,78.85 48.47,78.81 48.47,78.81C48.47,78.81 40.54,80 38,80.31C35.46,80.62 33.23,80.66 33.23,80.66C33.23,80.66 33.8,81.35 34.16,81.66C34.51,81.97 34.81,82.25 35.37,82.52C35.93,82.78 36.6,83.06 37.5,83.23C38.41,83.39 39.21,83.5 40.78,83.51C42.35,83.52 46.91,83.3 46.91,83.3C46.91,83.3 41.46,85.22 40,85.79C38.54,86.36 38.15,86.72 38.15,86.72C38.15,86.72 38.8,87.26 39.57,87.5C40.34,87.74 41.52,88.04 42.77,88.14C44.03,88.25 45.61,88.25 47.12,88.14C48.63,88.04 50.96,87.6 51.82,87.5C52.67,87.41 52.25,87.57 52.25,87.57C52.25,87.57 48.46,89.17 46.98,89.64C45.49,90.1 43.34,90.35 43.34,90.35C43.34,90.35 44.01,90.9 44.63,91.13C45.24,91.37 46.15,91.64 47.05,91.77C47.95,91.9 49.1,91.95 50.04,91.92C50.98,91.88 51.65,91.82 52.67,91.56C53.7,91.3 55.55,90.54 56.16,90.35C56.78,90.16 56.38,90.42 56.38,90.42C56.38,90.42 50.19,93.38 48.9,94.05C47.61,94.73 48.61,94.48 48.61,94.48C48.61,94.48 49.3,95.25 49.61,95.48C49.92,95.7 50.16,95.75 50.47,95.83C50.78,95.92 50.91,95.98 51.46,95.98C52.02,95.98 52.96,95.96 53.81,95.83C54.67,95.7 55.51,95.54 56.59,95.19C57.67,94.85 60.29,93.77 60.29,93.77C60.29,93.77 60.81,93.55 60.22,94.05C59.64,94.55 57.55,96.12 56.81,96.76C56.06,97.4 55.74,97.9 55.74,97.9C55.74,97.9 55.77,98.02 56.16,98.04C56.56,98.07 57.48,98.08 58.09,98.04C58.69,98.01 59.06,97.97 59.8,97.83C60.53,97.69 61.66,97.44 62.5,97.19C63.35,96.94 64.85,96.33 64.85,96.33C64.85,96.33 65.19,96.28 64.78,96.55C64.38,96.81 62.94,97.55 62.43,97.9C61.92,98.24 61.86,98.33 61.72,98.61C61.58,98.9 61.51,99.32 61.58,99.61C61.65,99.89 61.84,100.13 62.15,100.32C62.46,100.51 62.91,100.69 63.43,100.75C63.95,100.81 64.83,100.57 65.28,100.68C65.73,100.78 65.76,101.28 66.13,101.39C66.51,101.5 67.27,101.15 67.56,101.32C67.84,101.48 67.68,102.07 67.84,102.39C68.01,102.71 68.26,103.07 68.56,103.24C68.85,103.41 69.41,103.38 69.62,103.38C69.84,103.38 69.77,103.38 69.84,103.24C69.91,103.1 70.05,102.53 70.05,102.53C70.05,102.53 71.13,103.41 71.62,103.6C72.11,103.79 72.54,103.44 72.97,103.67C73.4,103.89 73.86,104.68 74.18,104.95C74.5,105.22 74.68,105.25 74.89,105.31C75.11,105.37 75.22,105.16 75.46,105.31C75.71,105.45 76.08,106.05 76.39,106.16C76.7,106.27 77.09,106.07 77.32,105.95C77.54,105.83 77.74,105.45 77.74,105.45C77.74,105.45 77.9,106.87 78.03,107.3C78.16,107.73 78.31,107.89 78.53,108.01C78.74,108.13 79.05,108.2 79.31,108.01C79.57,107.82 80.09,106.87 80.09,106.87C80.09,106.87 80.52,108.63 80.73,109.15C80.95,109.67 81.11,109.83 81.38,110.01C81.64,110.18 82.06,110.32 82.3,110.22C82.54,110.13 82.8,109.44 82.8,109.44C82.8,109.44 83.07,110.42 83.23,110.72C83.38,111.02 83.49,111.13 83.73,111.22C83.96,111.3 84.41,111.32 84.65,111.22C84.89,111.11 85.15,110.58 85.15,110.58C85.15,110.58 85.51,111.45 85.72,111.72C85.93,111.98 86.16,112.07 86.43,112.14C86.71,112.21 87.07,112.26 87.36,112.14C87.64,112.02 87.9,111.81 88.14,111.43C88.38,111.05 88.52,110.79 88.78,109.86C89.04,108.94 89.71,105.88 89.71,105.88C89.71,105.88 89.61,104.99 89.92,105.95C90.23,106.91 92.95,108.93 91.56,111.64C90.17,114.36 83.95,119.66 81.59,122.26C79.23,124.86 78.19,126.22 77.39,127.24C76.58,128.26 76.75,128.38 76.75,128.38C76.75,128.38 77.32,128.59 77.89,128.45C78.46,128.31 79.32,128 80.17,127.53C81.01,127.05 82.06,126.28 82.94,125.6C83.82,124.93 85,123.81 85.44,123.47C85.87,123.12 85.58,123.54 85.58,123.54C85.58,123.54 82.23,128.54 81.3,130.09C80.38,131.65 80.26,132.25 80.02,132.87C79.79,133.49 79.87,133.62 79.88,133.79C79.89,133.97 79.9,133.94 80.09,133.94C80.28,133.94 80.53,134.02 81.02,133.79C81.51,133.57 82.43,133.03 83.01,132.58C83.6,132.13 84.03,131.66 84.51,131.09C84.98,130.52 85.6,129.5 85.86,129.16C86.12,128.83 86.08,129.09 86.08,129.09C86.08,129.09 83.88,134.62 83.37,136.07C82.86,137.52 83.07,137.28 83.01,137.78C82.95,138.28 82.98,138.79 83.01,139.06C83.05,139.34 83.14,139.36 83.23,139.42C83.31,139.48 83.33,139.49 83.51,139.42C83.69,139.35 83.99,139.22 84.3,138.99C84.6,138.77 84.91,138.59 85.36,138.07C85.82,137.54 86.49,136.63 87,135.86C87.51,135.09 88.43,133.44 88.43,133.44C88.43,133.44 88.71,132.65 88.5,133.65C88.28,134.65 87.43,137.9 87.14,139.42C86.86,140.94 86.84,142.03 86.79,142.77C86.74,143.5 86.86,143.84 86.86,143.84C86.86,143.84 87.44,143.56 87.71,143.34C87.99,143.11 88.14,143.03 88.5,142.48C88.85,141.94 89.45,140.99 89.85,140.06C90.25,139.14 90.53,138.34 90.92,136.93C91.31,135.52 91.94,132.54 92.2,131.59C92.46,130.64 92.49,131.23 92.49,131.23C92.49,131.23 91.89,137.66 91.77,139.78C91.66,141.89 91.69,142.77 91.77,143.91C91.86,145.05 92.27,146.61 92.27,146.61C92.27,146.61 92.72,145.95 93.06,145.12C93.39,144.29 93.93,142.71 94.27,141.63C94.6,140.55 94.82,139.69 95.05,138.64C95.28,137.58 95.62,135.29 95.62,135.29C95.62,135.29 95.66,137.39 95.76,138.57C95.87,139.74 96.04,141.13 96.26,142.34C96.49,143.55 96.89,145.07 97.12,145.83C97.34,146.59 97.48,146.71 97.61,146.9C97.74,147.09 97.9,146.97 97.9,146.97C97.9,146.97 98.37,145.71 98.54,144.98C98.71,144.24 98.75,144.6 98.9,142.55C99.04,140.51 99.39,132.73 99.39,132.73C99.39,132.73 99.42,131.76 99.54,132.87C99.66,133.97 99.92,137.72 100.11,139.35C100.3,140.98 100.45,141.65 100.68,142.63C100.9,143.6 101.19,144.44 101.46,145.19C101.73,145.94 102.31,147.11 102.31,147.11C102.31,147.11 102.47,147.39 102.6,145.19C102.73,142.99 103.1,133.94 103.1,133.94C103.1,133.94 103.39,135.46 103.74,136.57C104.08,137.69 104.71,139.56 105.16,140.63C105.61,141.7 106.1,142.46 106.45,142.98C106.79,143.5 107.23,143.76 107.23,143.76C107.23,143.76 107.32,143.85 107.37,143.62C107.42,143.4 107.51,143.31 107.51,142.41C107.51,141.51 107.49,139.79 107.37,138.21C107.25,136.63 107.02,134.46 106.8,132.94C106.59,131.42 106.2,129.79 106.09,129.09C105.98,128.39 106.16,128.74 106.16,128.74C106.16,128.74 107.5,131.6 108.08,132.73C108.67,133.85 109.15,134.71 109.65,135.5C110.15,136.3 110.62,136.98 111.07,137.5C111.53,138.02 112.02,138.42 112.36,138.64C112.69,138.85 113.07,138.78 113.07,138.78C113.07,138.78 113.01,136.92 112.78,135.86C112.56,134.8 112.1,133.47 111.72,132.44C111.34,131.41 110.5,129.66 110.5,129.66C110.5,129.66 110.45,129.38 110.65,129.59C110.85,129.81 111.18,130.39 111.72,130.95C112.25,131.5 113.26,132.48 113.85,132.94C114.45,133.4 114.81,133.54 115.28,133.72C115.74,133.9 116.63,134.01 116.63,134.01C116.63,134.01 116.24,132.46 115.99,131.8C115.74,131.14 116,131.51 115.13,130.02C114.27,128.52 110.79,122.83 110.79,122.83C110.79,122.83 112.5,124.55 113.35,125.32C114.21,126.09 115.19,126.93 115.92,127.46C116.64,127.98 117.29,128.26 117.7,128.45C118.1,128.64 118.17,128.59 118.34,128.59C118.51,128.59 118.65,128.61 118.7,128.45C118.74,128.3 118.74,128.04 118.62,127.67C118.51,127.3 118.36,126.87 117.98,126.24C117.6,125.62 117.31,125.06 116.35,123.89C115.38,122.73 114.13,121.32 112.21,119.27C110.3,117.21 105.78,113.94 104.88,111.57C103.98,109.21 106.8,105.09 106.8,105.09C106.8,105.09 106.81,104.49 107.02,105.23C107.22,105.98 107.74,108.57 108.01,109.58C108.29,110.59 108.4,110.87 108.65,111.29C108.9,111.7 109.18,111.95 109.51,112.07C109.84,112.19 110.3,112.12 110.65,112C110.99,111.88 111.32,111.64 111.57,111.36C111.82,111.07 112.14,110.29 112.14,110.29C112.14,110.29 112.51,110.83 112.71,110.93C112.91,111.04 113.14,110.98 113.35,110.93C113.57,110.88 113.8,110.81 113.99,110.65C114.18,110.48 114.34,110.33 114.49,109.94C114.65,109.54 114.92,108.3 114.92,108.3C114.92,108.3 115.42,109.03 115.7,109.15C115.99,109.27 116.4,109.12 116.63,109.01C116.86,108.9 116.94,108.71 117.06,108.51C117.18,108.31 117.28,108.12 117.34,107.8C117.4,107.48 117.41,106.59 117.41,106.59C117.41,106.59 117.81,107.12 117.98,107.23C118.16,107.34 118.28,107.3 118.48,107.23C118.68,107.16 118.98,107 119.19,106.8C119.41,106.6 119.51,106.12 119.76,106.02C120.01,105.91 120.46,106.17 120.69,106.16C120.91,106.15 120.77,106.24 121.12,105.95C121.46,105.65 122.17,104.72 122.75,104.38C123.34,104.04 124.1,104.15 124.61,103.88C125.12,103.61 125.82,102.74 125.82,102.74C125.82,102.74 125.97,103.31 126.17,103.45C126.38,103.6 126.74,103.68 127.03,103.6C127.31,103.51 127.66,103.25 127.88,102.96C128.11,102.66 128.07,102.01 128.38,101.82C128.69,101.63 129.34,101.93 129.73,101.82C130.13,101.7 130.42,101.19 130.73,101.1C131.04,101.02 131.28,101.28 131.59,101.32C131.89,101.35 132.25,101.39 132.58,101.32C132.92,101.25 133.28,101.12 133.58,100.89C133.88,100.66 134.26,100.27 134.36,99.96C134.47,99.66 134.33,99.29 134.22,99.04C134.11,98.79 134.17,98.78 133.72,98.47C133.27,98.16 131.92,97.45 131.51,97.19C131.11,96.93 131.3,96.9 131.3,96.9C131.3,96.9 133.13,97.59 134.01,97.83C134.89,98.07 135.76,98.22 136.57,98.33C137.38,98.43 138.21,98.5 138.85,98.47C139.49,98.43 140.42,98.11 140.42,98.11C140.42,98.11 140.27,97.72 139.56,97.12C138.85,96.51 136.76,94.99 136.14,94.48C135.53,93.97 135.86,94.05 135.86,94.05C135.86,94.05 139.5,95.51 140.7,95.9C141.9,96.3 142.23,96.34 143.05,96.4C143.87,96.46 145.06,96.34 145.62,96.26C146.17,96.18 146.16,96.06 146.4,95.9C146.64,95.75 146.92,95.48 147.04,95.34C147.16,95.19 147.14,95.16 147.11,95.05C147.09,94.94 147.08,94.88 146.9,94.69C146.72,94.5 147.01,94.48 146.04,93.91C145.08,93.34 142,91.77 141.13,91.28C140.26,90.78 140.84,90.92 140.84,90.92C140.84,90.92 142.07,91.42 142.77,91.63C143.47,91.85 144.09,92.08 145.05,92.2C146.01,92.32 147.66,92.37 148.54,92.34C149.41,92.32 149.79,92.18 150.32,92.06C150.84,91.94 151.17,91.86 151.67,91.63C152.17,91.41 153.31,90.71 153.31,90.71C153.31,90.71 153.59,90.66 152.95,90.49C152.31,90.33 150.53,90.03 149.46,89.71C148.39,89.39 147.12,88.83 146.54,88.57C145.96,88.31 145.97,88.14 145.97,88.14C145.97,88.14 149.18,88.45 150.74,88.5C152.31,88.55 154.2,88.52 155.37,88.43C156.55,88.33 157.04,88.18 157.8,87.93C158.55,87.68 159.58,87.13 159.93,86.93C160.29,86.73 160.06,86.81 159.93,86.72C159.8,86.62 160.24,86.71 159.15,86.36C158.06,86.02 154.69,85.07 153.38,84.65C152.07,84.24 151.31,83.87 151.31,83.87C151.31,83.87 153.33,84.01 154.66,84.01C155.99,84.01 158.06,83.99 159.29,83.87C160.53,83.75 161.38,83.5 162.07,83.3C162.76,83.1 162.97,82.93 163.42,82.66C163.87,82.38 164.42,81.98 164.77,81.66C165.13,81.34 165.56,80.73 165.56,80.73C165.56,80.73 163.67,80.97 162.78,81.02C161.89,81.07 161.46,81.1 160.22,81.02C158.97,80.94 156.31,80.65 155.3,80.52C154.29,80.39 154.16,80.24 154.16,80.24C154.16,80.24 158.07,79.79 159.65,79.45C161.23,79.12 162.7,78.56 163.64,78.24C164.57,77.92 164.67,77.85 165.27,77.53C165.88,77.21 166.72,76.69 167.27,76.32C167.81,75.95 168.16,75.68 168.55,75.32C168.94,74.97 169.62,74.18 169.62,74.18C169.62,74.18 166.65,75.07 165.63,75.32C164.61,75.57 165.12,75.62 163.49,75.68C161.87,75.74 157.53,75.73 155.87,75.68C154.21,75.63 153.52,75.39 153.52,75.39C153.52,75.39 156.98,74.75 158.58,74.33C160.18,73.9 161.88,73.33 163.14,72.83C164.39,72.33 165.12,71.96 166.13,71.33C167.14,70.7 168.41,69.72 169.19,69.05C169.97,68.39 170.4,67.87 170.83,67.35C171.26,66.82 171.75,65.92 171.75,65.92C171.75,65.92 168.94,68.14 167.77,68.91C166.59,69.68 165.95,70.03 164.7,70.55C163.46,71.07 161.72,71.64 160.29,72.05C158.85,72.45 156.89,72.82 156.09,72.97C155.28,73.13 155.44,72.97 155.44,72.97C155.44,72.97 157.66,71.99 158.65,71.48C159.63,70.97 160.49,70.46 161.36,69.91C162.22,69.36 163.04,68.81 163.85,68.2C164.66,67.59 165.5,66.89 166.2,66.28C166.9,65.66 167.43,65.15 168.05,64.5C168.67,63.84 169.29,63.18 169.9,62.36C170.52,61.54 171.35,60.27 171.75,59.58C172.16,58.89 172.32,58.23 172.32,58.23Z';
  /* Découpe pour l'animation : aile gauche, aile droite, corps (tête + queue). Pivots aux épaules. */
  var CLIP_L = '0,0 86,0 84,72 86,90 89,106 84,116 0,116', CLIP_R = '112,0 200,0 200,116 116,116 111,106 113,85 112,60', CLIP_B = '86,0 112,0 112,60 113,85 111,106 116,116 200,116 200,200 0,200 0,116 84,116 89,106 86,90 84,72';
  // ailes levées : pivot au bas de l'attache ; ailes baissées : pivot en haut (aucun jour entre aile et corps)
  var PIVOT_UP = { l: [88, 104], r: [112, 104] }, PIVOT_DOWN = { l: [86, 84], r: [114, 84] };
  function birdMarkup(o) {
    o = o || {};
    return '<path class="aluma-bird" d="' + BIRD_D + '" fill="' + (o.ink || 'var(--encre)') + '"/>';
  }
  function birdParts(o) {
    o = o || {};
    var ink = o.ink || 'var(--encre)', id = 'aluma-clip-' + (++uid);
    var path = function (k) { return '<path d="' + BIRD_D + '" fill="' + ink + '" clip-path="url(#' + id + k + ')"/>'; };
    return '<g class="aluma-bird aluma-bird--parts"><defs>' +
      '<clipPath id="' + id + 'l"><polygon points="' + CLIP_L + '"/></clipPath>' +
      '<clipPath id="' + id + 'r"><polygon points="' + CLIP_R + '"/></clipPath>' +
      '<clipPath id="' + id + 'b"><polygon points="' + CLIP_B + '"/></clipPath></defs>' +
      '<g class="aluma-bird__pose">' +
      '<g class="aluma-bird__wing aluma-bird__wing--l">' + path('l') + '</g>' +
      '<g class="aluma-bird__wing aluma-bird__wing--r">' + path('r') + '</g>' +
      '<g class="aluma-bird__body">' + path('b') + '</g></g></g>';
  }

  function ringMarkup(o) {
    o = o || {};
    var ink = o.ink || 'var(--encre)', acc = o.accent || 'var(--rouge)';
    return '<circle cx="100" cy="100" r="94" fill="none" stroke="' + ink + '" stroke-width="2"/>' +
      '<g stroke="' + acc + '" stroke-width="3">' +
      '<line x1="100" y1="2" x2="100" y2="12"/><line x1="100" y1="188" x2="100" y2="198"/>' +
      '<line x1="2" y1="100" x2="12" y2="100"/><line x1="188" y1="100" x2="198" y2="100"/></g>';
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  var reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // prénom de l'agent (provisoire) : affiché au-dessus de l'oiseau, dans l'en-tête du téléphone et comme locuteur
  var AGENT_NAME = 'Elia';

  /* ---------- Logo ---------- */
  var Logo = {
    markup: function (p) {
      p = p || {};
      var size = p.size || 96;
      var svg = '<svg class="aluma-logo__mark" width="' + size + '" height="' + size + '" viewBox="0 0 200 200" role="img" aria-label="Aluma">' +
        (p.ring === false ? '' : ringMarkup(p)) + birdMarkup(p) + '</svg>';
      if (p.lockup) return Logo.lockup(p);
      var word = p.wordmark ? '<span class="aluma-logo__word" style="font-size:' + Math.round(size * 0.36) + 'px">' + Logo.wordmark() + '</span>' : '';
      return '<span class="aluma-logo">' + svg + word + '</span>';
    },
    // le mot « ALUMA » (police Aluma Display) avec « Project » dessous (Cinzel)
    wordmark: function (p) {
      p = p || {};
      return '<span class="aluma-wordmark' + (p.project === false ? ' is-solo' : '') + '" role="img" aria-label="Aluma Project"><b>Aluma</b>' + (p.project === false ? '' : '<small>Project</small>') + '</span>';
    },
    // logo complet : anneau + oiseau, « ALUMA » en travers du bas de l'anneau, « Project » dessous
    lockup: function (p) {
      p = p || {};
      var w = p.size || 320;
      return '<svg class="aluma-lockup" width="' + w + '" height="' + Math.round(w * 250 / 340) + '" viewBox="-70 -6 340 250" role="img" aria-label="Aluma Project">' +
        '<circle cx="100" cy="100" r="92" fill="none" style="stroke:var(--encre-muette)" stroke-width="11"/>' +
        '<g transform="translate(100 96) scale(.82) translate(-100 -100)">' + birdMarkup(p) + '</g>' +
        '<text x="100" y="183" text-anchor="middle" textLength="300" lengthAdjust="spacingAndGlyphs" class="aluma-lockup__word">ALUMA</text>' +
        '<text x="100" y="226" text-anchor="middle" class="aluma-lockup__project">Project</text></svg>';
    },
    mount: function (node, p) { node.innerHTML = Logo.markup(p); return { el: node.firstChild }; }
  };

  /* ---------- VoiceOrb : l'oiseau dans son anneau, états animés ---------- */
  var ORB_STATES = ['repos', 'ecoute', 'reflexion', 'tache', 'reponse'];
  var VoiceOrb = {
    states: ORB_STATES,
    mount: function (node, p) {
      p = p || {};
      var size = p.size || 360, N = p.bars || 72, R0 = 120;
      var state = p.state || 'repos', since = performance.now(), progress = p.progress == null ? null : p.progress;
      var root = el('div', 'aluma-orb');
      root.style.width = root.style.height = size + 'px';
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', p.label || 'Assistant Aluma');
      var bars = '';
      for (var i = 0; i < N; i++) bars += '<line x1="0" y1="-' + R0 + '" x2="0" y2="-' + (R0 + 4) + '" transform="rotate(' + (360 * i / N).toFixed(2) + ')"/>';
      root.innerHTML =
        '<svg viewBox="-200 -200 400 400" width="100%" height="100%">' +
        '<circle class="aluma-orb__halo" r="150"/>' +
        '<g class="aluma-orb__bars">' + bars + '</g>' +
        '<circle class="aluma-orb__ring" r="112"/>' +
        '<circle class="aluma-orb__progress" r="112" transform="rotate(-90)"/>' +
        '<g class="aluma-orb__think"><circle r="4"/><circle r="3"/><circle r="2.2"/></g>' +
        '<circle class="aluma-orb__inner" r="102"/>' +
        '<circle class="aluma-orb__dash" r="96"/>' +
        '<g class="aluma-orb__bird"><g transform="scale(1.16) translate(-100,-100)">' + birdParts() + '</g></g>' +
        '<text class="aluma-orb__pct" y="84" text-anchor="middle"></text>' +
        '</svg>';
      node.innerHTML = '';
      node.appendChild(root);
      var $ = function (q) { return root.querySelector(q); };
      var lines = root.querySelectorAll('.aluma-orb__bars line');
      var ring = $('.aluma-orb__ring'), halo = $('.aluma-orb__halo'), bird = $('.aluma-orb__bird');
      var wings = root.querySelectorAll('.aluma-bird__wing'), pose = $('.aluma-bird__pose');
      var prog = $('.aluma-orb__progress'), dash = $('.aluma-orb__dash'), pct = $('.aluma-orb__pct');
      var dots = root.querySelectorAll('.aluma-orb__think circle');
      var C = 2 * Math.PI * 112;
      prog.setAttribute('stroke-dasharray', C.toFixed(1) + ' ' + C.toFixed(1));
      var vals = new Float32Array(N);
      var ctx = null, analyser = null, data = null, stream = null, raf = 0, t0 = performance.now(), level = 0;
      var amp = reduced ? 0.25 : 1, mot = reduced ? 0.2 : 1;
      root.setAttribute('data-state', state);

      function synth(i, t, st) {
        var k = i < N / 2 ? i : N - 1 - i, x = k / (N / 2);
        switch (state) {
          case 'repos': return 0.06; // immobile
          case 'reflexion': return 0.03 + 0.02 * Math.sin(t * 3 + i * 0.5);
          case 'tache': {
            var a = (i / N) * Math.PI * 2, sweep = (t * 2.2) % (Math.PI * 2), d = Math.abs(Math.atan2(Math.sin(a - sweep), Math.cos(a - sweep)));
            return 0.05 + 0.6 * Math.max(0, 1 - d / 0.7);
          }
        }
        var env = state === 'reponse' ? (0.55 + 0.45 * Math.sin(t * 3.1) * Math.sin(t * 1.7 + 1)) : (0.35 + 0.25 * Math.sin(t * 2.3));
        var v = 0.5 + 0.5 * Math.sin(t * 9 + x * 11) * Math.sin(t * 5.3 + x * 23) + 0.25 * Math.sin(t * 17 + x * 40);
        return Math.max(0.05, Math.min(1, env * v * (1.1 - x * 0.6)));
      }
      // pose de l'oiseau : angle d'aile (° vers le haut), compression des ailes, décalage vertical, inclinaison
      function birdPose(t, st) {
        var a = 0, sx = 1, y = 0, rot = 0, sc = 1;
        switch (state) {
          case 'repos': break; // immobile
          case 'ecoute': a = 3 + level * 18; y = -level * 4; break;
          case 'reflexion': a = -12 + 2.5 * Math.sin(t * 2); sx = 0.86; rot = 4 * Math.sin(t * 0.9); y = 2; break;
          case 'tache': a = 5 + 3 * Math.sin(t * 1.5); rot = 4 * Math.sin(t * 0.8); y = 1.5 * Math.sin(t * 1.6); break;
          case 'reponse': a = 3 + level * 24; y = -level * 3; break;
        }
        return { a: a * mot, sx: 1 - (1 - sx) * mot, y: y * mot, rot: rot * mot, sc: 1 + (sc - 1) * mot };
      }
      function frame(now) {
        var t = (now - t0) / 1000, st = (now - since) / 1000, sum = 0, half = N / 2;
        if (analyser) analyser.getByteFrequencyData(data);
        var live = analyser && (state === 'ecoute' || state === 'reponse');
        for (var i = 0; i < N; i++) {
          var target;
          if (live) {
            var k = i < half ? i : N - 1 - i;
            target = Math.max(0.04, data[Math.floor((k / half) * data.length * 0.55)] / 255);
          } else target = synth(i, t, st);
          vals[i] += (target * amp - vals[i]) * 0.3;
          sum += vals[i];
          lines[i].setAttribute('y2', -(R0 + 4 + vals[i] * 56));
        }
        level = sum / N;
        ring.setAttribute('r', (112 + level * 10).toFixed(2));
        halo.style.opacity = Math.min(1, 0.15 + level * 2.2).toFixed(3);
        var b = birdPose(t, st);
        var pv = b.a >= 0 ? PIVOT_UP : PIVOT_DOWN;
        wings[0].setAttribute('transform', 'rotate(' + b.a.toFixed(2) + ' ' + pv.l + ') translate(' + pv.l + ') scale(' + b.sx.toFixed(3) + ' 1) translate(' + (-pv.l[0]) + ' ' + (-pv.l[1]) + ')');
        wings[1].setAttribute('transform', 'rotate(' + (-b.a).toFixed(2) + ' ' + pv.r + ') translate(' + pv.r + ') scale(' + b.sx.toFixed(3) + ' 1) translate(' + (-pv.r[0]) + ' ' + (-pv.r[1]) + ')');
        pose.setAttribute('transform', 'translate(100 96) rotate(' + b.rot.toFixed(2) + ') translate(-100 -96) translate(0 ' + b.y.toFixed(2) + ')');
        bird.setAttribute('transform', 'scale(' + ((1 + level * 0.04) * b.sc).toFixed(4) + ')');
        // réflexion : trois points en orbite + cercle pointillé qui tourne
        if (state === 'reflexion') {
          for (var d = 0; d < 3; d++) {
            var ang = t * (1.6 - d * 0.25) * mot + d * 0.5 - Math.PI / 2;
            dots[d].setAttribute('cx', (Math.cos(ang) * 112).toFixed(1)); dots[d].setAttribute('cy', (Math.sin(ang) * 112).toFixed(1));
          }
          dash.setAttribute('transform', 'rotate(' + ((t * 40 * mot) % 360).toFixed(1) + ')');
        }
        // tâche : arc de progression (ou segment qui tourne si indéterminé)
        if (state === 'tache') {
          if (progress == null) {
            prog.setAttribute('stroke-dasharray', (C * 0.18).toFixed(1) + ' ' + C.toFixed(1));
            prog.setAttribute('transform', 'rotate(' + ((-90 + t * 160 * mot) % 360).toFixed(1) + ')');
            pct.textContent = '';
          } else {
            prog.setAttribute('stroke-dasharray', (C * progress).toFixed(1) + ' ' + C.toFixed(1));
            prog.setAttribute('transform', 'rotate(-90)');
            pct.textContent = Math.round(progress * 100) + ' %';
          }
        }
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      function ensureCtx() {
        if (!ctx) {
          var AC = window.AudioContext || window.webkitAudioContext;
          ctx = new AC();
          analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.72;
          data = new Uint8Array(analyser.frequencyBinCount);
        }
        return ctx;
      }
      var api = {
        el: root,
        level: function () { return level; },
        state: function () { return state; },
        setState: function (s) { if (s !== state) { state = s; since = performance.now(); root.setAttribute('data-state', s); } },
        setProgress: function (v) { progress = v == null ? null : Math.max(0, Math.min(1, v)); },
        connectMic: function () {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject(new Error('micro indisponible'));
          return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
            stream = s;
            ensureCtx().createMediaStreamSource(s).connect(analyser);
            api.setState('ecoute');
            return api;
          });
        },
        connectAudio: function (audioEl) {
          ensureCtx().createMediaElementSource(audioEl).connect(analyser);
          analyser.connect(ctx.destination);
          api.setState('reponse');
          return api;
        },
        disconnect: function () {
          if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); });
          stream = null;
          if (ctx) ctx.close();
          ctx = analyser = null;
          api.setState('repos');
        },
        destroy: function () { cancelAnimationFrame(raf); api.disconnect(); }
      };
      return api;
    }
  };

  /* ---------- Backdrop : fond vivant (halo, anneaux, constellation, sol en perspective) ---------- */
  /* ---------- Ville néon (fond statique, cyberpunk) : dessinée une fois, redessinée au redimensionnement ou au changement de thème ---------- */
  function cityRng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // même couleur, transparente (évite les dégradés qui virent au gris en thème Jour)
  function clear0(c) {
    c = (c || '').trim();
    var m = /^#([0-9a-f]{6})$/i.exec(c);
    if (m) { var n = parseInt(m[1], 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',0)'; }
    m = /^rgba?\(([^,]+),([^,]+),([^,)]+)/.exec(c);
    return m ? 'rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',0)' : 'rgba(0,0,0,0)';
  }
  function drawCity(g, W, H, C, seed) {
    var rnd = cityRng(seed || 7), cx = W / 2, hz = Math.round(H * 0.68), s = Math.max(0.6, Math.min(1.6, W / 1280));
    var neon = [C['rouge'], C['rouge'], C['maison-capteur'], C['maison-actif'], C['marque']];
    var signs = [];
    function a(v) { g.globalAlpha = v; }
    function glow(color, blur) { g.shadowColor = color; g.shadowBlur = blur; }
    function noGlow() { g.shadowBlur = 0; g.shadowColor = 'transparent'; }
    // 1. ciel : du fond vers une lueur rouge à l'horizon
    a(1);
    var sky = g.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, C['fond']); sky.addColorStop(0.55, C['fond']); sky.addColorStop(1, C['fond-halo']);
    g.fillStyle = sky; g.fillRect(0, 0, W, hz);
    // halos de néon dans le smog (bleu à gauche, rouge à droite)
    [[0.18, 0.3, C['maison-capteur'], 0.16], [0.82, 0.22, C['rouge'], 0.2], [0.5, 0.05, C['marque'], 0.14]].forEach(function (h) {
      var hx = W * h[0], hy = hz - H * h[1], rr = W * 0.42, hg = g.createRadialGradient(hx, hy, 0, hx, hy, rr);
      hg.addColorStop(0, h[2]); hg.addColorStop(1, clear0(h[2]));
      a(h[3]); g.fillStyle = hg; g.fillRect(0, 0, W, hz);
    });
    // quelques étoiles derrière le smog
    g.fillStyle = C['encre'];
    for (var i = 0; i < 70; i++) { a(0.15 + rnd() * 0.35); g.fillRect(rnd() * W, rnd() * hz * 0.55, 1, 1); }
    // 2. grand anneau néon derrière la ville (soleil rétro découpé en bandes)
    var R = Math.min(W, H) * 0.42;
    g.save(); g.beginPath(); g.rect(0, 0, W, hz); g.clip();
    a(0.35); g.lineWidth = 2; g.strokeStyle = C['rouge']; glow(C['rouge'], 18);
    g.beginPath(); g.arc(cx, hz, R, Math.PI, 0); g.stroke();
    a(0.12); g.lineWidth = 1; g.beginPath(); g.arc(cx, hz, R * 1.18, Math.PI, 0); g.stroke();
    noGlow(); a(0.10); g.fillStyle = C['rouge'];
    for (var k = 0; k < 7; k++) { var yy = hz - R * 0.08 - k * R * 0.1, hh = 2 + k * 0.8; g.fillRect(cx - R, yy, 2 * R, hh); }
    g.restore();
    // véhicules volants : traînées de lumière
    for (var f = 0; f < 9; f++) {
      var fc = rnd() < 0.5 ? C['rouge'] : C['maison-capteur'], fx = rnd() * W, fy = H * (0.12 + rnd() * 0.36), fl = (18 + rnd() * 46) * s;
      var fg = g.createLinearGradient(fx, 0, fx + fl, 0); fg.addColorStop(0, clear0(fc)); fg.addColorStop(1, fc);
      a(0.8); g.fillStyle = fg; glow(fc, 8); g.fillRect(fx, fy, fl, 1.5); g.fillStyle = C['encre']; g.fillRect(fx + fl - 2, fy - 0.5, 2.5, 2.5); noGlow();
    }
    // 3. bâtiments : une couche = une profondeur
    function layer(o) {
      var x = o.x0;
      while (x < o.x1) {
        var w = (o.wMin + rnd() * (o.wMax - o.wMin)) * s, d = Math.abs(x + w / 2 - cx) / W;
        var hgt = (o.hMin + rnd() * (o.hMax - o.hMin)) * H;
        if (d < o.gap) hgt *= 0.35 + d / o.gap * 0.65; // passage dégagé derrière l'oiseau
        var top = hz - hgt;
        a(1); g.fillStyle = o.fill; g.fillRect(x, top, w, hgt + 1);
        // toit : marches, antenne et balise rouge
        if (rnd() < 0.45) { g.fillRect(x + w * 0.2, top - 6 * s, w * 0.5, 6 * s); }
        if (rnd() < o.ant) {
          var ax = x + w * (0.3 + rnd() * 0.4), ah = (14 + rnd() * 30) * s;
          a(0.8); g.strokeStyle = o.fill; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ax, top); g.lineTo(ax, top - ah); g.stroke();
          a(1); g.fillStyle = C['rouge']; glow(C['rouge'], 8); g.fillRect(ax - 1.5, top - ah - 1.5, 3, 3); noGlow();
        }
        // fenêtres
        var cw = o.win * s, ch = o.win * 1.6 * s;
        for (var wy = top + 6 * s; wy < hz - 4; wy += ch * 1.9) {
          for (var wx = x + 3 * s; wx < x + w - cw - 2; wx += cw * 2.1) {
            var r = rnd();
            if (r < o.lit) { a(0.45 + rnd() * 0.45); g.fillStyle = r < o.lit * 0.22 ? C['maison-capteur'] : C['maison-actif']; g.fillRect(wx, wy, cw, ch); }
          }
        }
        // liseré néon sur une arête
        if (rnd() < o.rim) {
          var rc = neon[Math.floor(rnd() * neon.length)];
          a(0.75); g.fillStyle = rc; glow(rc, 10); g.fillRect(rnd() < 0.5 ? x : x + w - 1.5, top, 1.5, hgt); noGlow();
        }
        // bandeau néon en haut de la tour
        if (rnd() < o.band) {
          var bc = neon[Math.floor(rnd() * neon.length)];
          a(0.85); g.fillStyle = bc; glow(bc, 14); g.fillRect(x + 2, top + 3 * s, w - 4, 2); noGlow();
        }
        // enseigne néon (verticale ou horizontale)
        if (rnd() < o.sign && w > 26 * s) {
          var sc = neon[Math.floor(rnd() * neon.length)], vert = rnd() < 0.6;
          var sw = vert ? (6 + rnd() * 6) * s : w * (0.5 + rnd() * 0.3), sh = vert ? (30 + rnd() * 70) * s : (5 + rnd() * 4) * s;
          var sx = vert ? x + (rnd() < 0.5 ? -sw * 0.4 : w - sw * 0.6) : x + (w - sw) / 2, sy = top + hgt * (0.15 + rnd() * 0.45);
          a(0.95); g.fillStyle = sc; glow(sc, 22); g.fillRect(sx, sy, sw, sh);
          a(0.6); glow(sc, 40); g.fillRect(sx, sy, sw, sh); noGlow();
          if (vert) { a(0.85); g.fillStyle = C['fond']; for (var ly = sy + 6 * s; ly < sy + sh - 6 * s; ly += 11 * s) g.fillRect(sx + sw * 0.3, ly, sw * 0.4, 5 * s); }
          signs.push({ x: sx, w: sw, c: sc, y: sy, h: sh, a: o.reflect });
        }
        x += w + (rnd() * o.gapPx) * s;
      }
    }
    layer({ x0: -20, x1: W + 20, wMin: 22, wMax: 60, hMin: 0.07, hMax: 0.2, gap: 0.12, fill: C['surface-200'], win: 1.6, lit: 0.12, rim: 0.15, sign: 0.08, band: 0.05, ant: 0.2, gapPx: 2, reflect: 0.12 });
    // brume au pied des tours lointaines
    var fog = g.createLinearGradient(0, hz - H * 0.14, 0, hz);
    fog.addColorStop(0, clear0(C['rouge-halo'])); fog.addColorStop(1, C['rouge-halo']);
    a(1); g.fillStyle = fog; g.fillRect(0, hz - H * 0.14, W, H * 0.14);
    layer({ x0: -30, x1: W + 30, wMin: 40, wMax: 105, hMin: 0.16, hMax: 0.42, gap: 0.2, fill: C['surface-100'], win: 2.2, lit: 0.2, rim: 0.45, sign: 0.5, band: 0.22, ant: 0.35, gapPx: 14, reflect: 0.28 });
    // tours proches sur les bords (derrière le rail et les widgets)
    [[-40, W * 0.16], [W * 0.84, W + 40]].forEach(function (b, side) {
      layer({ x0: b[0], x1: b[1], wMin: 70, wMax: 130, hMin: 0.48, hMax: 0.7, gap: 0, fill: C['fond'], win: 2.6, lit: 0.1, rim: 0.7, sign: 0.7, band: 0.4, ant: 0.5, gapPx: 6, reflect: 0.32 });
    });
    // grande enseigne verticale ALUMA sur la tour de droite
    var vx = W * 0.9, vy = hz - H * 0.6, fs = Math.round(22 * s);
    g.save(); g.translate(vx, vy); g.font = fs + 'px Aluma, "Space Grotesk", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
    a(0.9); g.fillStyle = C['rouge']; glow(C['rouge'], 18);
    'ALUMA'.split('').forEach(function (ch, j) { g.fillText(ch, 0, j * fs * 1.15); });
    noGlow(); g.restore();
    signs.push({ x: vx - fs * 0.5, w: fs, c: C['rouge'], y: vy, h: fs * 5.75, a: 0.25 });
    // 4. sol mouillé : fond, grille en perspective, reflets des enseignes
    a(1); g.fillStyle = C['fond']; g.fillRect(0, hz, W, H - hz);
    g.strokeStyle = C['rouge']; g.lineWidth = 1;
    for (var q = -18; q <= 18; q++) { a(0.22); g.beginPath(); g.moveTo(cx + q * 8 * s, hz); g.lineTo(cx + q * W * 0.12, H + 40); g.stroke(); }
    for (var j = 1; j <= 11; j++) { var dd = j / 11, yy2 = hz + (H - hz) * dd * dd; a(0.08 + 0.25 * dd); g.beginPath(); g.moveTo(0, yy2); g.lineTo(W, yy2); g.stroke(); }
    a(0.6); g.strokeStyle = C['rouge']; glow(C['rouge'], 12); g.beginPath(); g.moveTo(0, hz + 0.5); g.lineTo(W, hz + 0.5); g.stroke(); noGlow();
    signs.forEach(function (sg) {
      var depth = H - hz, top2 = hz + (hz - (sg.y + sg.h)) * 0.25, len = Math.min(depth, sg.h * 1.6 + 40 * s);
      var gr = g.createLinearGradient(0, top2, 0, top2 + len);
      gr.addColorStop(0, sg.c); gr.addColorStop(1, clear0(sg.c));
      a(sg.a); g.fillStyle = gr; g.fillRect(sg.x, top2, sg.w, len);
    });
    // 5. pluie fine
    g.strokeStyle = C['encre']; g.lineWidth = 1;
    for (var p2 = 0; p2 < 260; p2++) { var rx = rnd() * W, ry = rnd() * H, rl = (8 + rnd() * 18) * s; a(0.05 + rnd() * 0.06); g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - rl * 0.18, ry + rl); g.stroke(); }
    // 6. calme derrière l'oiseau + vignette
    var cy = H * 0.52, calm = g.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.34);
    calm.addColorStop(0, C['fond']); calm.addColorStop(1, clear0(C['fond']));
    a(0.75); g.fillStyle = calm; g.fillRect(0, 0, W, H);
    var vg = g.createRadialGradient(cx, H / 2, Math.max(W, H) * 0.35, cx, H / 2, Math.max(W, H) * 0.78);
    vg.addColorStop(0, clear0(C['fond'])); vg.addColorStop(1, C['fond']);
    a(0.85); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    a(1);
  }

  var Backdrop = {
    styles: ['ville', 'ville-mobile', 'vivant'],
    mount: function (node, p) {
      p = p || {};
      var st = p.style || 'ville';
      if (st === 'ville' || st === 'ville-mobile') return Backdrop.city(node, p);
      var cv = el('canvas', 'aluma-backdrop');
      cv.setAttribute('aria-hidden', 'true');
      node.appendChild(cv);
      var g = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, t0 = performance.now();
      var C = {};
      function readColors() {
        var cs = getComputedStyle(node);
        ['fond', 'fond-halo', 'rouge', 'encre', 'ligne', 'acier'].forEach(function (k) { C[k] = cs.getPropertyValue('--' + k).trim() || '#000'; });
      }
      var P = [], NP = p.particles || 90;
      for (var i = 0; i < NP; i++) P.push({ a: Math.random() * Math.PI * 2, r: 0.2 + Math.random() * 0.75, s: (0.02 + Math.random() * 0.05) * (Math.random() < 0.5 ? -1 : 1), z: 0.6 + Math.random() * 1.2, ph: Math.random() * 6 });
      function size() {
        var b = node.getBoundingClientRect();
        W = Math.max(1, b.width); H = Math.max(1, b.height);
        cv.width = W * dpr; cv.height = H * dpr;
        cv.style.width = W + 'px'; cv.style.height = H + 'px';
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function center() {
        if (p.center) { var c = p.center(); if (c) return c; }
        return { x: W / 2, y: H * 0.52 };
      }
      function frame(now) {
        var t = (now - t0) / 1000, lv = p.level ? p.level() : 0.1, c = center();
        var R = Math.max(W, H);
        g.globalAlpha = 1;
        g.fillStyle = C['fond']; g.fillRect(0, 0, W, H);
        // halo central
        var grd = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, R * 0.6);
        grd.addColorStop(0, C['fond-halo']); grd.addColorStop(1, C['fond']);
        g.fillStyle = grd; g.fillRect(0, 0, W, H);
        // sol en perspective
        var hz = H * 0.66, vx = c.x;
        g.strokeStyle = C['ligne']; g.lineWidth = 1;
        for (var k = -14; k <= 14; k++) {
          g.globalAlpha = 0.55;
          g.beginPath(); g.moveTo(vx + k * 6, hz); g.lineTo(vx + k * W * 0.16, H + 40); g.stroke();
        }
        var off = reduced ? 0 : (t * 0.25) % 1;
        for (var j = 0; j < 12; j++) {
          var d = (j + off) / 12, y = hz + (H - hz) * d * d;
          g.globalAlpha = 0.65 * d; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
        }
        // masque haut du sol
        var fade = g.createLinearGradient(0, hz - 2, 0, hz + (H - hz) * 0.35);
        fade.addColorStop(0, C['fond']); fade.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalAlpha = 0.85; g.fillStyle = fade; g.fillRect(0, hz - 2, W, (H - hz) * 0.35 + 2);
        // anneaux concentriques
        g.strokeStyle = C['ligne'];
        for (var q = 1; q <= 5; q++) {
          var rr = 180 + q * 90;
          g.globalAlpha = 0.9 - q * 0.14; g.lineWidth = 1;
          g.beginPath(); g.arc(c.x, c.y, rr, 0, Math.PI * 2); g.stroke();
        }
        // arcs rouges en rotation
        g.strokeStyle = C['rouge']; g.lineWidth = 1.5;
        var sp = reduced ? 0 : t;
        g.globalAlpha = 0.45 + lv; g.beginPath(); g.arc(c.x, c.y, 270, sp * 0.15, sp * 0.15 + 0.9); g.stroke();
        g.globalAlpha = 0.3 + lv * 0.6; g.beginPath(); g.arc(c.x, c.y, 360, -sp * 0.09 + 2, -sp * 0.09 + 2.5); g.stroke();
        g.setLineDash([2, 6]); g.globalAlpha = 0.35; g.beginPath(); g.arc(c.x, c.y, 450, sp * 0.05, sp * 0.05 + 2.2); g.stroke(); g.setLineDash([]);
        // constellation
        var pts = [];
        for (var n = 0; n < P.length; n++) {
          var o = P[n];
          if (!reduced) o.a += o.s * 0.016 * (1 + lv * 4);
          var rad = 170 + o.r * R * 0.55;
          var x = c.x + Math.cos(o.a) * rad, y2 = c.y + Math.sin(o.a) * rad * 0.62;
          pts.push([x, y2, o]);
        }
        g.lineWidth = 0.7; g.strokeStyle = C['rouge'];
        for (var a = 0; a < pts.length; a++) for (var b = a + 1; b < pts.length; b++) {
          var dx = pts[a][0] - pts[b][0], dy = pts[a][1] - pts[b][1], dd = dx * dx + dy * dy;
          if (dd < 90 * 90) { g.globalAlpha = (1 - Math.sqrt(dd) / 90) * 0.35; g.beginPath(); g.moveTo(pts[a][0], pts[a][1]); g.lineTo(pts[b][0], pts[b][1]); g.stroke(); }
        }
        g.fillStyle = C['encre'];
        for (var m = 0; m < pts.length; m++) {
          var tw = 0.35 + 0.35 * Math.sin(t * 2 + pts[m][2].ph);
          g.globalAlpha = tw; g.beginPath(); g.arc(pts[m][0], pts[m][1], pts[m][2].z, 0, Math.PI * 2); g.fill();
        }
        // vignette
        var vg = g.createRadialGradient(W / 2, H / 2, R * 0.35, W / 2, H / 2, R * 0.75);
        vg.addColorStop(0, clear0(C['fond'])); vg.addColorStop(1, C['fond']);
        g.globalAlpha = 0.9; g.fillStyle = vg; g.fillRect(0, 0, W, H);
        g.globalAlpha = 1;
        raf = requestAnimationFrame(frame);
      }
      readColors(); size();
      var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(size) : null;
      if (ro) ro.observe(node);
      var mo = new MutationObserver(readColors);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      raf = requestAnimationFrame(frame);
      return { el: cv, refresh: readColors, destroy: function () { cancelAnimationFrame(raf); if (ro) ro.disconnect(); mo.disconnect(); cv.remove(); } };
    }
  };

  // version téléphone (portrait) : rue en canyon, néons courts et rangés, sol mouillé doux sans grille
  function drawCityMobile(g, W, H, C, seed) {
    var rnd = cityRng((seed || 7) + 11), cx = W / 2, hz = Math.round(H * 0.74), s = Math.max(0.7, Math.min(1.3, W / 390));
    var neon = [C['rouge'], C['rouge'], C['maison-capteur'], C['maison-actif']];
    var signs = [];
    function a(v) { g.globalAlpha = v; }
    function glow(c, b) { g.shadowColor = c; g.shadowBlur = b; }
    function noGlow() { g.shadowBlur = 0; g.shadowColor = 'transparent'; }
    // ciel
    a(1);
    var sky = g.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, C['fond']); sky.addColorStop(0.5, C['fond']); sky.addColorStop(1, C['fond-halo']);
    g.fillStyle = sky; g.fillRect(0, 0, W, hz);
    [[0.15, 0.42, C['maison-capteur'], 0.14], [0.85, 0.3, C['rouge'], 0.18]].forEach(function (h) {
      var hx = W * h[0], hy = hz - H * h[1], rr = W * 0.8, hg = g.createRadialGradient(hx, hy, 0, hx, hy, rr);
      hg.addColorStop(0, h[2]); hg.addColorStop(1, clear0(h[2]));
      a(h[3]); g.fillStyle = hg; g.fillRect(0, 0, W, hz);
    });
    g.fillStyle = C['encre'];
    for (var i = 0; i < 40; i++) { a(0.15 + rnd() * 0.3); g.fillRect(rnd() * W, rnd() * hz * 0.45, 1, 1); }
    // anneau rétro derrière la ville
    var R = W * 0.46;
    g.save(); g.beginPath(); g.rect(0, 0, W, hz); g.clip();
    a(0.32); g.strokeStyle = C['rouge']; g.lineWidth = 1.5; glow(C['rouge'], 14);
    g.beginPath(); g.arc(cx, hz, R, Math.PI, 0); g.stroke(); noGlow();
    a(0.08); g.fillStyle = C['rouge'];
    for (var k = 0; k < 6; k++) g.fillRect(cx - R, hz - R * 0.1 - k * R * 0.12, 2 * R, 1.5 + k * 0.6);
    g.restore();
    // fenêtres d'un bâtiment
    function windows(x, top, w, hgt, size, lit) {
      var cw = size * s, ch = size * 1.6 * s;
      for (var wy = top + 6 * s; wy < top + hgt - 4; wy += ch * 2) {
        for (var wx = x + 3 * s; wx < x + w - cw - 2; wx += cw * 2.2) {
          var r = rnd();
          if (r < lit) { a(0.4 + rnd() * 0.45); g.fillStyle = r < lit * 0.25 ? C['maison-capteur'] : C['maison-actif']; g.fillRect(wx, wy, cw, ch); }
        }
      }
    }
    // tours lointaines, basses au centre
    var x = -10;
    while (x < W + 10) {
      var w = (16 + rnd() * 30) * s, d = Math.abs(x + w / 2 - cx) / W, h = (0.06 + rnd() * 0.1) * H * (0.55 + d);
      a(1); g.fillStyle = C['surface-200']; g.fillRect(x, hz - h, w, h);
      windows(x, hz - h, w, h, 1.3, 0.1);
      x += w + rnd() * 3 * s;
    }
    var fog = g.createLinearGradient(0, hz - H * 0.1, 0, hz);
    fog.addColorStop(0, clear0(C['rouge-halo'])); fog.addColorStop(1, C['rouge-halo']);
    a(1); g.fillStyle = fog; g.fillRect(0, hz - H * 0.1, W, H * 0.1);
    // rue en canyon : tours de plus en plus hautes vers les bords, façades tournées vers le centre
    function side(x0, x1, dir) {
      var xx = x0;
      while ((dir > 0 && xx < x1) || (dir < 0 && xx > x1)) {
        var w = (38 + rnd() * 34) * s, bx = dir > 0 ? xx : xx - w;
        var edge = dir > 0 ? 1 - (bx + w / 2) / (W * 0.36) : (bx + w / 2 - W * 0.64) / (W * 0.36);
        edge = Math.max(0, Math.min(1, edge));
        var h = (0.16 + edge * 0.42 + rnd() * 0.06) * H, top = hz - h;
        a(1); g.fillStyle = edge > 0.6 ? C['fond'] : C['surface-100']; g.fillRect(bx, top, w, h + 1);
        windows(bx, top, w, h, 2, 0.16);
        // néon court sur l'arête tournée vers la rue
        var ex = dir > 0 ? bx + w - 1.5 : bx, ec = neon[Math.floor(rnd() * neon.length)], el0 = top + h * 0.1, el = h * (0.18 + rnd() * 0.2);
        a(0.7); g.fillStyle = ec; glow(ec, 10); g.fillRect(ex, el0, 1.5, el); noGlow();
        // bandeau de toit
        if (rnd() < 0.35) { var bc = neon[Math.floor(rnd() * neon.length)]; a(0.8); g.fillStyle = bc; glow(bc, 12); g.fillRect(bx + 3, top + 3 * s, w - 6, 2); noGlow(); }
        // enseigne verticale accrochée côté rue
        if (rnd() < 0.55) {
          var sc = neon[Math.floor(rnd() * neon.length)], sw = (6 + rnd() * 4) * s, sh = (34 + rnd() * 46) * s;
          var sx = dir > 0 ? bx + w - sw * 0.5 : bx - sw * 0.5, sy = top + h * (0.25 + rnd() * 0.35);
          if (sy + sh < hz - 10) {
            a(0.95); g.fillStyle = sc; glow(sc, 18); g.fillRect(sx, sy, sw, sh); noGlow();
            a(0.85); g.fillStyle = C['fond']; for (var ly = sy + 5 * s; ly < sy + sh - 5 * s; ly += 10 * s) g.fillRect(sx + sw * 0.3, ly, sw * 0.4, 4 * s);
            signs.push({ x: sx, w: sw, c: sc });
          }
        }
        xx += dir * (w + rnd() * 6 * s);
      }
    }
    side(-6, W * 0.36, 1);
    side(W + 6, W * 0.64, -1);
    // enseigne ALUMA sur la grande tour de droite
    var fs = Math.round(15 * s), vx = W - 22 * s, vy = hz - H * 0.5;
    g.save(); g.font = fs + 'px Aluma, "Space Grotesk", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
    a(0.9); g.fillStyle = C['rouge']; glow(C['rouge'], 14);
    'ALUMA'.split('').forEach(function (ch, j) { g.fillText(ch, vx, vy + j * fs * 1.15); });
    noGlow(); g.restore();
    signs.push({ x: vx - fs * 0.5, w: fs, c: C['rouge'] });
    // sol mouillé : lueur douce à l'horizon, reflets flous sous chaque enseigne, pas de grille
    var gd = g.createLinearGradient(0, hz, 0, H);
    gd.addColorStop(0, C['fond-halo']); gd.addColorStop(0.35, C['fond']); gd.addColorStop(1, C['fond']);
    a(1); g.fillStyle = gd; g.fillRect(0, hz, W, H - hz);
    var hg2 = g.createLinearGradient(0, hz, 0, hz + H * 0.03);
    hg2.addColorStop(0, C['rouge-halo']); hg2.addColorStop(1, clear0(C['rouge-halo']));
    a(0.5); g.fillStyle = hg2; g.fillRect(0, hz, W, H * 0.03);
    var hasFilter = 'filter' in g;
    if (hasFilter) g.filter = 'blur(' + Math.round(3 * s) + 'px)';
    signs.forEach(function (sg) {
      var len = (H - hz) * (0.5 + rnd() * 0.3), gr = g.createLinearGradient(0, hz, 0, hz + len);
      gr.addColorStop(0, sg.c); gr.addColorStop(1, clear0(sg.c));
      a(0.3); g.fillStyle = gr; g.fillRect(sg.x - sg.w * 0.2, hz + 2, sg.w * 1.4, len);
    });
    // reflet du soleil rétro, centré
    var cr = g.createLinearGradient(0, hz, 0, hz + (H - hz) * 0.6);
    cr.addColorStop(0, C['rouge']); cr.addColorStop(1, clear0(C['rouge']));
    a(0.12); g.fillStyle = cr; g.fillRect(cx - R * 0.6, hz + 2, R * 1.2, (H - hz) * 0.6);
    if (hasFilter) g.filter = 'none';
    // pluie
    g.strokeStyle = C['encre']; g.lineWidth = 1;
    for (var p2 = 0; p2 < 90; p2++) { var rx = rnd() * W, ry = rnd() * H, rl = (8 + rnd() * 14) * s; a(0.05 + rnd() * 0.05); g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - rl * 0.15, ry + rl); g.stroke(); }
    // calme derrière l'oiseau + vignette
    var cy = H * 0.5, calm = g.createRadialGradient(cx, cy, 0, cx, cy, W * 0.55);
    calm.addColorStop(0, C['fond']); calm.addColorStop(1, clear0(C['fond']));
    a(0.7); g.fillStyle = calm; g.fillRect(0, 0, W, H);
    var vg = g.createRadialGradient(cx, H * 0.5, H * 0.3, cx, H * 0.5, H * 0.75);
    vg.addColorStop(0, clear0(C['fond'])); vg.addColorStop(1, C['fond']);
    a(0.8); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    a(1);
  }

  // fond statique « ville néon » : rien ne bouge, dessiné une seule fois
  Backdrop.city = function (node, p) {
    var cv = el('canvas', 'aluma-backdrop aluma-backdrop--ville');
    cv.setAttribute('aria-hidden', 'true');
    node.appendChild(cv);
    var g = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), C = {}, W = 1, H = 1;
    var KEYS = ['fond', 'fond-halo', 'rouge', 'rouge-halo', 'rouge-profond', 'encre', 'encre-muette', 'ligne', 'acier', 'surface-100', 'surface-200', 'maison-actif', 'maison-capteur', 'marque'];
    function readColors() { var cs = getComputedStyle(node); KEYS.forEach(function (k) { C[k] = cs.getPropertyValue('--' + k).trim() || '#000'; }); }
    function draw() {
      var b = node.getBoundingClientRect(); W = Math.max(1, Math.round(b.width)); H = Math.max(1, Math.round(b.height));
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      (p.style === 'ville-mobile' ? drawCityMobile : drawCity)(g, W, H, C, p.seed || 7);
    }
    var pending = 0;
    function later() { cancelAnimationFrame(pending); pending = requestAnimationFrame(draw); }
    readColors(); draw();
    // la police Aluma de l'enseigne peut arriver après le premier dessin
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(later) : null; if (ro) ro.observe(node);
    var mo = new MutationObserver(function () { readColors(); later(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { el: cv, refresh: function () { readColors(); draw(); }, destroy: function () { if (ro) ro.disconnect(); mo.disconnect(); cv.remove(); } };
  };

  /* ---------- TranscriptBar ---------- */
  var TranscriptBar = {
    mount: function (node, p) {
      p = p || {};
      var root = el('section', 'aluma-transcript');
      root.setAttribute('aria-live', 'polite');
      root.innerHTML =
        '<header class="aluma-transcript__meta"><span class="aluma-transcript__dot"></span>' +
        '<span class="aluma-transcript__who">' + esc(p.speaker || 'Aluma') + '</span>' +
        '<span class="aluma-transcript__state"></span></header>' +
        '<div class="aluma-transcript__clip"><p class="aluma-transcript__text"></p></div>';
      node.innerHTML = '';
      node.appendChild(root);
      var txt = root.querySelector('.aluma-transcript__text');
      var clip = root.querySelector('.aluma-transcript__clip');
      var stEl = root.querySelector('.aluma-transcript__state');
      var timer = 0;
      function fit() { root.classList.toggle('is-overflow', txt.scrollHeight > clip.clientHeight + 1); }
      var api = {
        el: root,
        setState: function (s) { stEl.textContent = s || ''; },
        setText: function (text, typing, done) {
          clearInterval(timer);
          if (!typing || reduced) { txt.textContent = text; root.classList.remove('is-typing'); fit(); if (done) done(); return; }
          var i = 0; txt.textContent = ''; root.classList.add('is-typing');
          timer = setInterval(function () {
            i += 2; txt.textContent = text.slice(0, i); fit();
            if (i >= text.length) { clearInterval(timer); root.classList.remove('is-typing'); if (done) done(); }
          }, p.speed || 28);
        }
      };
      api.setState(p.state || 'Réponse');
      api.setText(p.text || '', p.typing !== false);
      return api;
    }
  };

  /* ---------- Icônes + ToolRail ---------- */
  var ICONS = {
    micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    conversation: '<path d="M4 5h16v11H9l-5 4z"/>',
    recherche: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    fichiers: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    vision: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    memoire: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    agenda: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    graphique: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
    image: '<rect x="3" y="5" width="18" height="14"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/>',
    chiffre: '<path d="M4 18h16M7 14V9M12 14V5M17 14v-3"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    reglages: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    meteo: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M9 19h8a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.4 1.4A3 3 0 0 0 9 19z"/>',
    horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    musique: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    piece: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="5"/><path d="M12 9v6"/>',
    maison: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    carte: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    fermer: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function icon(id, sz) {
    sz = sz || 22;
    return '<svg viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">' + (ICONS[id] || '') + '</svg>';
  }
  var DEFAULT_TOOLS = [
    { id: 'micro', label: 'Voix' }, { id: 'conversation', label: 'Conversation' }, { id: 'recherche', label: 'Recherche web' },
    { id: 'fichiers', label: 'Fichiers' }, { id: 'vision', label: 'Vision' }, { id: 'memoire', label: 'Mémoire' },
    { id: 'agenda', label: 'Agenda' }, { id: 'code', label: 'Code' }
  ];
  var ToolRail = {
    icons: ICONS,
    mount: function (node, p) {
      p = p || {};
      var tools = p.tools || DEFAULT_TOOLS, active = p.active || 'micro';
      var root = el('nav', 'aluma-rail');
      root.setAttribute('aria-label', 'Outils');
      var html = '<div class="aluma-rail__logo">' + Logo.markup({ size: 40 }) + '</div><div class="aluma-rail__list">';
      tools.forEach(function (t) {
        html += '<button type="button" class="aluma-rail__btn" data-id="' + esc(t.id) + '" data-label="' + esc(t.label) + '" aria-label="' + esc(t.label) + '">' + icon(t.icon || t.id) + '</button>';
      });
      html += '</div><div class="aluma-rail__foot"><button type="button" class="aluma-rail__btn" data-id="reglages" data-label="Réglages" aria-label="Réglages">' + icon('reglages') + '</button></div>';
      root.innerHTML = html;
      node.innerHTML = '';
      node.appendChild(root);
      function setActive(id) {
        active = id;
        root.querySelectorAll('.aluma-rail__btn').forEach(function (b) {
          var on = b.getAttribute('data-id') === id;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.aluma-rail__btn');
        if (!b) return;
        setActive(b.getAttribute('data-id'));
        if (p.onSelect) p.onSelect(b.getAttribute('data-id'));
      });
      setActive(active);
      return { el: root, setActive: setActive };
    }
  };

  /* ---------- Carte : style MapLibre aux couleurs d'Aluma + vue carte ---------- */
  function tok(name, fallback) {
    var v = typeof getComputedStyle === 'function' ? getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim() : '';
    return v || fallback;
  }
  function isDark(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return true;
    var n = parseInt(m[1], 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 128;
  }
  function palette() {
    var dark = isDark(tok('fond', '#000000'));
    return {
      eau: dark ? tok('noir', '#000000') : tok('acier', '#b9b4ad'), terre: tok('surface-200', '#16161a'), terre2: tok('surface-100', '#0c0c0e'),
      ligne: tok('ligne', '#2a2a30'), acier: tok('acier', '#3a3a42'), encre: tok('encre', '#f2f0ed'), muette: tok('encre-muette', '#9a9a9f'),
      rouge: tok('rouge', '#ff0000'), profond: tok('rouge-profond', '#4a0810'), fond: tok('fond', '#000000'), halo: tok('fond-halo', '#1f050b'),
      // couleurs propres à la carte (tokens carte-* et trajet*)
      eauC: tok('carte-eau', '#0f2a36'), terreC: tok('carte-terre', '#2a2620'), foret: tok('carte-foret', '#1f3a28'), relief: tok('carte-relief', '#5a4c36'),
      glacier: tok('carte-glacier', '#e2ebef'), ville: tok('carte-ville', '#4a3422'), route: tok('carte-route', '#b09a76'), autoroute: tok('carte-autoroute', '#e8973c'),
      trajet: tok('trajet', '#1c2f8f'), trajetBord: tok('trajet-bord', '#dbe4ff'), trajetLueur: tok('trajet-lueur', 'rgba(80,120,255,.55)')
    };
  }
  var MapStyle = {
    /* Style MapLibre complet.
       - opts.source : URL d'un jeu de tuiles vectorielles au schéma OpenMapTiles (ex. 'pmtiles://carte/france.pmtiles').
         Sans source : seulement le fond, le ciel et la projection (la vue de démo ajoute ses propres données GeoJSON).
       - opts.glyphs : serveur de polices local (défaut '/carte/glyphs/{fontstack}/{range}.pbf').
       - opts.projection : 'globe' (défaut) ou 'mercator'. */
    build: function (opts) {
      opts = opts || {};
      var c = opts.colors || palette();
      var F = { r: ['Space Grotesk Regular'], m: ['Space Grotesk Medium'], mono: ['JetBrains Mono Regular'] };
      var style = {
        version: 8, name: 'Aluma ' + (opts.theme || 'nuit'),
        projection: { type: opts.projection || 'globe' },
        sky: {
          'sky-color': c.fond, 'horizon-color': c.profond, 'fog-color': c.fond,
          'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.4,
          'atmosphere-blend': 0 // l'atmosphère bleue native est remplacée par un halo rouge (voir MapView)
        },
        glyphs: opts.glyphs || '/carte/glyphs/{fontstack}/{range}.pbf',
        sources: {},
        layers: [{ id: 'fond', type: 'background', paint: { 'background-color': opts.source ? c.terreC : c.eauC } }]
      };
      if (!opts.source) return style;
      var S = 'omt';
      style.sources[S] = { type: 'vector', url: opts.source, attribution: '© OpenStreetMap' };
      var L = function (o) { o.source = S; style.layers.push(o); };
      var cls = function (v) { return ['match', ['get', 'class'], v, true, false]; };
      L({ id: 'vegetation', type: 'fill', 'source-layer': 'landcover', filter: cls(['wood', 'grass', 'farmland']), paint: { 'fill-color': c.foret, 'fill-opacity': 0.85 } });
      L({ id: 'villes-zones', type: 'fill', 'source-layer': 'landuse', filter: cls(['residential', 'commercial', 'industrial', 'retail']), paint: { 'fill-color': c.ville, 'fill-opacity': 0.8 } });
      L({ id: 'roche', type: 'fill', 'source-layer': 'landcover', filter: cls(['rock', 'sand']), paint: { 'fill-color': c.relief, 'fill-opacity': 0.8 } });
      L({ id: 'glacier', type: 'fill', 'source-layer': 'landcover', filter: cls(['ice', 'snow']), paint: { 'fill-color': c.glacier, 'fill-opacity': 0.9 } });
      L({ id: 'parcs', type: 'fill', 'source-layer': 'park', paint: { 'fill-color': c.foret, 'fill-outline-color': c.relief } });
      L({ id: 'eau', type: 'fill', 'source-layer': 'water', paint: { 'fill-color': c.eauC } });
      L({ id: 'rivieres', type: 'line', 'source-layer': 'waterway', paint: { 'line-color': c.eauC, 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.8, 14, 3] } });
      L({ id: 'frontieres', type: 'line', 'source-layer': 'boundary', filter: ['<=', ['get', 'admin_level'], 4], paint: { 'line-color': c.rouge, 'line-opacity': 0.6, 'line-width': 1, 'line-dasharray': [3, 3] } });
      L({ id: 'routes-petites', type: 'line', 'source-layer': 'transportation', minzoom: 11, filter: cls(['minor', 'service', 'track']), paint: { 'line-color': c.route, 'line-opacity': 0.5, 'line-width': ['interpolate', ['linear'], ['zoom'], 11, 0.5, 16, 4] } });
      L({ id: 'routes', type: 'line', 'source-layer': 'transportation', filter: cls(['secondary', 'tertiary', 'primary', 'trunk']), paint: { 'line-color': c.route, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.6, 16, 6] } });
      L({ id: 'autoroutes', type: 'line', 'source-layer': 'transportation', filter: cls(['motorway']), paint: { 'line-color': c.autoroute, 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1, 16, 8] } });
      L({ id: 'voies-ferrees', type: 'line', 'source-layer': 'transportation', filter: cls(['rail']), paint: { 'line-color': c.acier, 'line-width': 1, 'line-dasharray': [1, 2] } });
      L({ id: 'batiments-3d', type: 'fill-extrusion', 'source-layer': 'building', minzoom: 14, paint: { 'fill-extrusion-color': c.ville, 'fill-extrusion-opacity': 0.6, 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 6], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0] } });
      var txt = { 'text-color': c.encre, 'text-halo-color': c.terreC, 'text-halo-width': 1.4 };
      L({ id: 'noms-routes', type: 'symbol', 'source-layer': 'transportation_name', minzoom: 13, layout: { 'symbol-placement': 'line', 'text-field': ['get', 'name'], 'text-font': F.r, 'text-size': 11 }, paint: txt });
      L({ id: 'sommets', type: 'symbol', 'source-layer': 'mountain_peak', minzoom: 10, layout: { 'text-field': ['concat', '▲ ', ['get', 'name'], '\n', ['to-string', ['get', 'ele']], ' m'], 'text-font': F.mono, 'text-size': 10, 'text-letter-spacing': 0.08 }, paint: txt });
      L({ id: 'noms-eau', type: 'symbol', 'source-layer': 'water_name', layout: { 'text-field': ['get', 'name'], 'text-font': F.r, 'text-size': 11 }, paint: { 'text-color': c.glacier, 'text-opacity': 0.7 } });
      L({ id: 'villes', type: 'symbol', 'source-layer': 'place', filter: cls(['city', 'town', 'village']), layout: { 'text-field': ['get', 'name'], 'text-font': F.m, 'text-size': ['match', ['get', 'class'], 'city', 15, 'town', 13, 11] }, paint: { 'text-color': c.encre, 'text-halo-color': c.terreC, 'text-halo-width': 1.6 } });
      L({ id: 'pays', type: 'symbol', 'source-layer': 'place', filter: cls(['country']), maxzoom: 6, layout: { 'text-field': ['upcase', ['get', 'name']], 'text-font': F.mono, 'text-size': 11, 'text-letter-spacing': 0.2 }, paint: txt });
      return style;
    },
    // décodage TopoJSON → GeoJSON (fond de carte de démo, ex. world-atlas)
    fromTopo: function (topo, name) {
      var tf = topo.transform, arcs = topo.arcs.map(function (arc) {
        var x = 0, y = 0;
        return arc.map(function (p) {
          if (!tf) return p.slice();
          x += p[0]; y += p[1];
          return [x * tf.scale[0] + tf.translate[0], y * tf.scale[1] + tf.translate[1]];
        });
      });
      function ring(ids) {
        var out = [];
        ids.forEach(function (i) {
          var a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
          a.forEach(function (pt, k) { if (k || !out.length) out.push(pt); });
        });
        return out;
      }
      var obj = topo.objects[name], geoms = obj.type === 'GeometryCollection' ? obj.geometries : [obj];
      return {
        type: 'FeatureCollection', features: geoms.filter(function (g) { return g.type; }).map(function (g) {
          var coords = g.type === 'Polygon' ? g.arcs.map(ring) : g.type === 'MultiPolygon' ? g.arcs.map(function (p) { return p.map(ring); }) : [];
          return { type: 'Feature', properties: g.properties || {}, geometry: { type: g.type, coordinates: coords } };
        })
      };
    }
  };

  var MAP_DEMO = {
    places: [
      { id: 'annecy', name: 'Annecy', kind: 'depart', lngLat: [6.1294, 45.8992] },
      { id: 'chamonix', name: 'Chamonix', kind: 'arrivee', lngLat: [6.8694, 45.9237], type: 'Ville', rows: [['Département', 'Haute-Savoie'], ['Altitude', '1 035 m'], ['Chalet', 'des Aiguilles'], ['Météo', '−2 °C, éclaircies']] },
      { id: 'geneve', name: 'Genève', kind: 'lieu', lngLat: [6.1432, 46.2044] },
      { id: 'montblanc', name: 'Mont Blanc · 4 806 m', kind: 'sommet', lngLat: [6.8652, 45.8326] }
    ],
    route: { mode: 'Voiture', duration: '1 h 10', distance: '98 km', via: 'par Cluses et Sallanches', coords: [[6.1294, 45.8992], [6.2, 45.98], [6.311, 46.067], [6.406, 46.078], [6.5, 46.07], [6.579, 46.06], [6.61, 46.0], [6.631, 45.936], [6.687, 45.919], [6.75, 45.9], [6.799, 45.89], [6.84, 45.905], [6.8694, 45.9237]] },
    lakes: [
      [[6.15, 46.21], [6.22, 46.31], [6.33, 46.40], [6.50, 46.46], [6.63, 46.51], [6.80, 46.47], [6.92, 46.40], [6.90, 46.38], [6.80, 46.40], [6.62, 46.41], [6.48, 46.38], [6.35, 46.35], [6.25, 46.27], [6.17, 46.20], [6.15, 46.21]],
      [[6.125, 45.905], [6.165, 45.885], [6.19, 45.86], [6.215, 45.82], [6.245, 45.79], [6.235, 45.775], [6.205, 45.8], [6.175, 45.83], [6.145, 45.86], [6.12, 45.89], [6.125, 45.905]]
    ]
  };
  // relief de démonstration : courbes de niveau remplies en teintes d'altitude (forêt → roche → glacier).
  // En production : tuiles de relief (contours + ombrage) sur la carte hors ligne.
  function blob(cx, cy, r, seed, n) {
    var ring = [];
    for (var a = 0; a <= (n || 48); a++) {
      var t = a / (n || 48) * Math.PI * 2, k = 1 + 0.22 * Math.sin(t * 3 + seed) + 0.1 * Math.sin(t * 7 + seed * 2);
      ring.push([cx + Math.cos(t) * r * k * 1.4, cy + Math.sin(t) * r * k]);
    }
    return ring;
  }
  var PEAKS = [[6.8652, 45.8326, 10, 0.22, 1], [6.98, 45.97, 7, 0.13, 0.82], [6.45, 45.93, 6, 0.11, 0.7], [6.62, 46.17, 6, 0.11, 0.7], [6.3, 46.0, 5, 0.09, 0.6], [6.6, 45.78, 6, 0.12, 0.75]];
  function contours() {
    var f = [];
    PEAKS.forEach(function (pk, j) {
      for (var k = 1; k <= pk[2]; k++) {
        var r = pk[3] * (pk[2] - k + 1) / pk[2];
        f.push({ type: 'Feature', properties: { lvl: (k / pk[2]) * pk[4], major: k % 3 === 0 }, geometry: { type: 'Polygon', coordinates: [blob(pk[0], pk[1], r, j + k * 0.7, 64)] } });
      }
    });
    return { type: 'FeatureCollection', features: f };
  }
  var DEMO_FORESTS = [[6.35, 45.95, 0.07], [6.55, 46.13, 0.08], [6.25, 45.8, 0.09], [6.76, 46.05, 0.07], [6.42, 45.84, 0.06], [6.05, 46.02, 0.06], [6.7, 46.25, 0.08], [6.9, 46.1, 0.06]];
  var DEMO_TOWNS = [[6.1294, 45.8992, 0.025], [6.1432, 46.2044, 0.045], [6.8694, 45.9237, 0.012], [6.579, 46.06, 0.014], [6.631, 45.936, 0.012], [6.406, 46.078, 0.012], [6.48, 46.37, 0.018], [6.63, 46.52, 0.03], [6.311, 46.067, 0.01]];
  var DEMO_ROADS = [
    { c: 'autoroute', p: [[6.13, 45.91], [6.1, 46.0], [6.08, 46.07], [6.1, 46.15], [6.13, 46.19]] },
    { c: 'autoroute', p: [[6.17, 46.18], [6.3, 46.13], [6.4, 46.08], [6.58, 46.06], [6.63, 45.94], [6.7, 45.92]] },
    { c: 'autoroute', p: [[6.15, 46.21], [6.24, 46.31], [6.4, 46.42], [6.63, 46.52]] },
    { c: 'route', p: [[6.7, 45.92], [6.8, 45.89], [6.87, 45.92], [6.95, 45.98]] },
    { c: 'route', p: [[6.13, 45.9], [6.2, 45.8], [6.3, 45.72], [6.39, 45.67]] },
    { c: 'route', p: [[6.13, 45.9], [6.32, 45.9], [6.42, 45.9], [6.58, 45.94]] },
    { c: 'route', p: [[6.311, 46.067], [6.48, 46.37]] },
    { c: 'route', p: [[6.13, 45.9], [5.92, 45.69]] }
  ];
  function fc(list) { return { type: 'FeatureCollection', features: list }; }
  function graticule(step, box) {
    var f = [], b = box || [-180, -80, 180, 80], d = box ? step : 4;
    for (var lon = b[0]; lon <= b[2]; lon += step) { var l = []; for (var la = b[1]; la <= b[3] + 1e-9; la += d) l.push([lon, la]); f.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: l } }); }
    for (var lat = b[1]; lat <= b[3]; lat += step) { var m = []; for (var lo = b[0]; lo <= b[2] + 1e-9; lo += d) m.push([lo, lat]); f.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: m } }); }
    return { type: 'FeatureCollection', features: f };
  }
  var MAP_ICONS = {
    plus: '<path d="M12 5v14M5 12h14"/>', moins: '<path d="M5 12h14"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    plan: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    cible: '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'
  };
  function mIcon(k) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">' + MAP_ICONS[k] + '</svg>'; }
  function fmtCoord(ll) { return Math.abs(ll.lat).toFixed(2) + '° ' + (ll.lat >= 0 ? 'N' : 'S') + ' · ' + Math.abs(ll.lng).toFixed(2) + '° ' + (ll.lng >= 0 ? 'E' : 'O'); }

  var LIVE = [];
  var MapView = {
    style: MapStyle,
    land: null,
    // fond de terres partagé par toutes les cartes ouvertes (ex. world-atlas décodé avec MapStyle.fromTopo)
    setLand: function (geo) { MapView.land = geo; LIVE.forEach(function (v) { v.setLand(geo); }); },
    demo: MAP_DEMO,
    mount: function (node, p) {
      p = p || {};
      var places = p.places || MAP_DEMO.places, route = p.route === undefined ? MAP_DEMO.route : p.route, lakes = p.lakes || MAP_DEMO.lakes;
      var dest = places.filter(function (x) { return x.kind === 'arrivee'; })[0];
      var root = el('div', 'aluma-map' + (p.compact ? ' aluma-map--compact' : ''));
      root.innerHTML = '<div class="aluma-map__glow"></div><div class="aluma-map__canvas"></div>' +
        '<div class="aluma-map__hud aluma-map__hud--tl"><span class="aluma-map__coords">—</span></div>' +
        '<div class="aluma-map__ctrl">' +
        '<button type="button" data-a="plus" aria-label="Zoomer">' + mIcon('plus') + '</button>' +
        '<button type="button" data-a="moins" aria-label="Dézoomer">' + mIcon('moins') + '</button>' +
        '<button type="button" data-a="proj" aria-label="Globe ou plan">' + mIcon('plan') + '</button>' +
        '<button type="button" data-a="route" aria-label="Recentrer sur le trajet">' + mIcon('cible') + '</button></div>' +
        '<div class="aluma-map__attr">© OpenStreetMap · Natural Earth</div>' +
        (p.card !== false && dest ? '<aside class="aluma-map__card">' +
          '<div class="aluma-map__kind">Arrivée · ' + esc(dest.type || '') + '</div>' +
          '<div class="aluma-map__name">' + esc(dest.name) + '</div>' +
          (dest.rows ? '<dl>' + dest.rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' : '') +
          (route ? '<div class="aluma-map__route"><span class="aluma-map__dur">' + esc(route.duration) + '</span><span>' + esc(route.distance) + ' · ' + esc(route.mode) + '</span><span class="aluma-map__via">' + esc(route.via || '') + '</span></div>' : '') +
          '</aside>' : '');
      node.innerHTML = '';
      node.appendChild(root);
      if (!p.land && MapView.land) p.land = MapView.land;
      var canvas = root.querySelector('.aluma-map__canvas'), coordsEl = root.querySelector('.aluma-map__coords');
      var api = { el: root, map: null };
      var gl = window.maplibregl;
      if (!gl) { // repli sans MapLibre : schéma statique du globe
        root.classList.add('is-static');
        canvas.innerHTML = '<svg viewBox="0 0 400 260" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="var(--ligne)">' +
          '<circle cx="200" cy="130" r="110" fill="var(--carte-eau)"/><ellipse cx="200" cy="130" rx="55" ry="110"/><ellipse cx="200" cy="130" rx="110" ry="40"/><path d="M90 130h220M200 20v220"/></g>' +
          '<path d="M176 112l14 -14 18 4 12 -6 14 10" fill="none" stroke="var(--trajet-bord)" stroke-width="6"/><path d="M176 112l14 -14 18 4 12 -6 14 10" fill="none" stroke="var(--trajet)" stroke-width="3.5"/><circle cx="176" cy="112" r="4" fill="var(--encre)"/><circle cx="234" cy="106" r="5" fill="var(--rouge)"/></svg>';
        coordsEl.textContent = 'CARTE HORS LIGNE';
        api.flyToRoute = api.showGlobe = api.setLand = function () {};
        return api;
      }
      var map = new gl.Map({ container: canvas, style: MapStyle.build(p.style), center: p.center || [20, 30], zoom: p.zoom != null ? p.zoom : 1.3, attributionControl: false, interactive: p.interactive !== false, fadeDuration: 0 });
      api.map = map;
      var c = palette(), spinning = p.start !== 'route' && !reduced, proj = 'globe';
      map.on('load', function () {
        map.addSource('graticule', { type: 'geojson', data: graticule(15) });
        map.addLayer({ id: 'graticule', type: 'line', source: 'graticule', paint: { 'line-color': c.eauC === c.fond ? c.ligne : c.trajetBord, 'line-width': 0.6, 'line-opacity': ['interpolate', ['linear'], ['zoom'], 2, 0.18, 6, 0.05] } });
        map.addSource('terres', { type: 'geojson', data: p.land || { type: 'FeatureCollection', features: [] } });
        map.addLayer({ id: 'terres', type: 'fill', source: 'terres', paint: { 'fill-color': c.terreC } });
        map.addLayer({ id: 'frontieres', type: 'line', source: 'terres', paint: { 'line-color': c.rouge, 'line-opacity': ['interpolate', ['linear'], ['zoom'], 2, 0.25, 6, 0.6], 'line-dasharray': [3, 2], 'line-width': ['interpolate', ['linear'], ['zoom'], 2, 0.4, 8, 1.2] } });
        if (p.contours !== false) {
          map.addSource('forets', { type: 'geojson', data: fc(DEMO_FORESTS.map(function (q, i) { return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [blob(q[0], q[1], q[2], i * 1.7)] } }; })) });
          map.addLayer({ id: 'forets', type: 'fill', source: 'forets', paint: { 'fill-color': c.foret, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0, 7, 0.9] } });
          map.addSource('relief', { type: 'geojson', data: contours() });
          map.addLayer({ id: 'relief', type: 'fill', source: 'relief', paint: { 'fill-color': ['interpolate', ['linear'], ['get', 'lvl'], 0, c.foret, 0.45, c.relief, 0.78, c.relief, 0.86, c.glacier], 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0, 7, 0.95] } });
          map.addLayer({ id: 'courbes', type: 'line', source: 'relief', paint: { 'line-color': c.terreC, 'line-width': ['case', ['get', 'major'], 1.2, 0.5], 'line-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0, 8, 0.8] } });
          map.addSource('villes', { type: 'geojson', data: fc(DEMO_TOWNS.map(function (q, i) { return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [blob(q[0], q[1], q[2], i + 3, 24)] } }; })) });
          map.addLayer({ id: 'villes', type: 'fill', source: 'villes', paint: { 'fill-color': c.ville, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0, 7, 1] } });
          map.addSource('routes', { type: 'geojson', data: fc(DEMO_ROADS.map(function (r) { return { type: 'Feature', properties: { c: r.c }, geometry: { type: 'LineString', coordinates: r.p } }; })) });
          map.addLayer({ id: 'routes', type: 'line', source: 'routes', minzoom: 5, layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': ['match', ['get', 'c'], 'autoroute', c.autoroute, c.route], 'line-width': ['match', ['get', 'c'], 'autoroute', 2.2, 1.4], 'line-opacity': 0.9 } });
        }
        map.addSource('grille', { type: 'geojson', data: graticule(0.25, [4, 44, 9, 48]) });
        map.addLayer({ id: 'grille', type: 'line', source: 'grille', minzoom: 6, paint: { 'line-color': c.encre, 'line-width': 0.5, 'line-dasharray': [2, 4], 'line-opacity': 0.12 } });
        map.addSource('lacs', { type: 'geojson', data: { type: 'FeatureCollection', features: lakes.map(function (r) { return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [r] } }; }) } });
        map.addLayer({ id: 'lacs', type: 'fill', source: 'lacs', paint: { 'fill-color': c.eauC } });
        if (route) {
          map.addSource('trajet', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: route.coords } } });
          var rl = { 'line-join': 'round', 'line-cap': 'round' };
          map.addLayer({ id: 'trajet-lueur', type: 'line', source: 'trajet', layout: rl, paint: { 'line-color': c.trajetLueur, 'line-width': 16, 'line-blur': 10 } });
          map.addLayer({ id: 'trajet-bord', type: 'line', source: 'trajet', layout: rl, paint: { 'line-color': c.trajetBord, 'line-width': 7.5 } });
          map.addLayer({ id: 'trajet', type: 'line', source: 'trajet', layout: rl, paint: { 'line-color': c.trajet, 'line-width': 4.5 } });
        }
        places.forEach(function (pl) {
          var m = el('div', 'aluma-pin aluma-pin--' + (pl.kind || 'lieu'), '<span class="aluma-pin__dot"></span><span class="aluma-pin__label">' + esc(pl.name) + '</span>');
          new gl.Marker({ element: m, anchor: 'center' }).setLngLat(pl.lngLat).addTo(map);
        });
        if (p.start === 'route') api.flyToRoute(0);
        else if (p.autoFly != null) setTimeout(function () { api.flyToRoute(); }, p.autoFly);
      });
      var glow = root.querySelector('.aluma-map__glow');
      function hud() {
        var ce = map.getCenter(), z = map.getZoom();
        coordsEl.textContent = fmtCoord(ce) + ' · Z ' + z.toFixed(1);
        // halo rouge autour du globe (remplace l'atmosphère bleue) ; s'efface en zoomant
        var r = 76 * Math.pow(2, z), op = proj === 'globe' ? Math.max(0, Math.min(1, (3.2 - z) / 1.6)) : 0;
        glow.style.width = glow.style.height = (r * 2) + 'px';
        glow.style.opacity = op.toFixed(2);
        root.classList.toggle('is-far', z < 6);
      }
      map.on('move', hud);
      map.on('load', hud);
      (function spin() {
        if (!api.map) return;
        if (spinning && map.loaded && map.isStyleLoaded()) { var ce = map.getCenter(); map.jumpTo({ center: [ce.lng + 0.12, ce.lat] }); }
        requestAnimationFrame(spin);
      })();
      map.on('mousedown', function () { spinning = false; });
      map.on('touchstart', function () { spinning = false; });
      api.flyToRoute = function (duration) {
        spinning = false;
        var pts = (route ? route.coords : []).concat(places.filter(function (x) { return x.kind !== 'lieu'; }).map(function (x) { return x.lngLat; }));
        var b = new gl.LngLatBounds(pts[0], pts[0]);
        pts.forEach(function (q) { b.extend(q); });
        var w = root.clientWidth, side = p.card === false ? 60 : Math.min(300, w * 0.4);
        var pad = w < 480 ? { top: 50, right: 60, bottom: p.card === false ? 50 : 130, left: 40 } : { top: 60, right: 170, bottom: 60, left: side };
        map.fitBounds(b, { padding: pad, pitch: 25, bearing: -8, duration: duration == null ? (reduced ? 0 : 4500) : duration, essential: true, maxZoom: 10 });
      };
      api.showGlobe = function () { map.easeTo({ zoom: 1.3, pitch: 0, bearing: 0, duration: 2500 }); spinning = !reduced; };
      api.setProjection = function (t) {
        proj = t; map.setProjection({ type: t }); hud();
        root.querySelector('[data-a="proj"]').innerHTML = mIcon(t === 'globe' ? 'plan' : 'globe');
      };
      api.setLand = function (geo) { var s = map.getSource('terres'); if (s) s.setData(geo); else p.land = geo; };
      root.querySelector('.aluma-map__ctrl').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var a = b.getAttribute('data-a'); spinning = false;
        if (a === 'plus') map.zoomIn(); else if (a === 'moins') map.zoomOut();
        else if (a === 'proj') api.setProjection(proj === 'globe' ? 'mercator' : 'globe');
        else if (a === 'route') api.flyToRoute(1500);
      });
      if (typeof ResizeObserver === 'function') new ResizeObserver(function () { map.resize(); }).observe(canvas);
      api.destroy = function () { var m = api.map; api.map = null; LIVE.splice(LIVE.indexOf(api), 1); m.remove(); };
      LIVE.push(api);
      return api;
    }
  };

  /* ---------- CoinFlip : pile ou face (le tirage vient de Python, l'interface ne fait que l'animer) ---------- */
  function randomSide() {
    var a = new Uint8Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else a[0] = Math.random() * 256;
    return a[0] & 1 ? 'pile' : 'face';
  }
  // les deux côtés de la pièce : métal, guilloché, légende circulaire, motif central
  function coinSide(side) {
    var id = 'aluma-coin-' + (++uid), f = function (n) { return n.toFixed(1); };
    var g = '<defs><radialGradient id="' + id + 'm" cx=".35" cy=".3" r=".9">' +
      '<stop offset="0" style="stop-color:var(--acier)"/><stop offset=".55" style="stop-color:var(--surface-200)"/><stop offset="1" style="stop-color:var(--surface-100)"/></radialGradient>' +
      '<path id="' + id + 't" d="M100,100 m-73,0 a73,73 0 1,1 146,0 a73,73 0 1,1 -146,0"/></defs>';
    // tranche crénelée
    var edge = '<circle cx="100" cy="100" r="97" fill="none" style="stroke:var(--acier)" stroke-width="6" stroke-dasharray="1.6 1.6"/>' +
      '<circle cx="100" cy="100" r="99" fill="none" style="stroke:var(--rouge)" stroke-width="2"/>';
    var disc = '<circle cx="100" cy="100" r="93" fill="url(#' + id + 'm)"/>';
    // guilloché : rosace de fines ellipses (face) ou de cercles décalés (pile)
    var guil = '<g fill="none" style="stroke:var(--encre)" stroke-opacity=".09" stroke-width=".6">';
    for (var i = 0; i < 24; i++) guil += side === 'face'
      ? '<ellipse cx="100" cy="100" rx="58" ry="20" transform="rotate(' + (i * 7.5) + ' 100 100)"/>'
      : '<circle cx="' + f(100 + Math.cos(i / 24 * Math.PI * 2) * 18) + '" cy="' + f(100 + Math.sin(i / 24 * Math.PI * 2) * 18) + '" r="42"/>';
    guil += '</g>';
    var rings = '<circle cx="100" cy="100" r="84" fill="none" style="stroke:var(--encre-muette)" stroke-width=".8" stroke-dasharray="1 3"/>' +
      '<circle cx="100" cy="100" r="63" fill="none" style="stroke:var(--encre-muette)" stroke-opacity=".5" stroke-width=".6"/>';
    var legend = '<text style="fill:var(--encre-muette);font-family:var(--font-mono)" font-size="9" letter-spacing="2"><textPath href="#' + id + 't" textLength="440" lengthAdjust="spacing">' +
      (side === 'face' ? 'ALUMA · ASSISTANT LOCAL · MMXXVI · FACE ·' : 'PILE · UN · ALUMA · PILE · UN · ALUMA ·') + '</textPath></text>';
    var ticks = '<g style="stroke:var(--rouge)" stroke-width="2.5">';
    [0, 90, 180, 270].forEach(function (a) { var r = a * Math.PI / 180; ticks += '<line x1="' + f(100 + Math.cos(r) * 86) + '" y1="' + f(100 + Math.sin(r) * 86) + '" x2="' + f(100 + Math.cos(r) * 92) + '" y2="' + f(100 + Math.sin(r) * 92) + '"/>'; });
    ticks += '</g>';
    var center;
    if (side === 'face') {
      center = '<g transform="translate(100 100) scale(.6) translate(-100 -100)">' + birdMarkup() + '</g>' +
        [45, 135, 225, 315].map(function (a) { var r = a * Math.PI / 180; return '<circle cx="' + f(100 + Math.cos(r) * 63) + '" cy="' + f(100 + Math.sin(r) * 63) + '" r="2" style="fill:var(--rouge)"/>'; }).join('');
    } else {
      var leaves = '';
      for (var k = 0; k < 7; k++) {
        [-1, 1].forEach(function (sd) {
          var a = (90 + sd * (28 + k * 13)) * Math.PI / 180, x = 100 + Math.cos(a) * 52, y = 100 + Math.sin(a) * 52;
          var deg = (90 + sd * (28 + k * 13)) + 90 + sd * 25;
          leaves += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="6" ry="2.4" transform="rotate(' + f(deg) + ' ' + f(x) + ' ' + f(y) + ')"/>';
        });
      }
      center = '<g style="fill:var(--encre-muette)" fill-opacity=".75">' + leaves + '</g>' +
        '<text x="100" y="98" text-anchor="middle" dominant-baseline="middle" style="fill:var(--encre);font-family:var(--font-display)" font-size="72">1</text>' +
        '<text x="101.5" y="138" text-anchor="middle" style="fill:var(--encre-muette);font-family:var(--font-mono)" font-size="9" letter-spacing="3">PILE</text>' +
        '<path d="M58 98 l5 -5 l5 5 l-5 5 z M132 98 l5 -5 l5 5 l-5 5 z" style="fill:var(--rouge)"/>';
    }
    return '<svg viewBox="0 0 200 200" aria-hidden="true">' + g + edge + disc + guil + rings + legend + ticks + center + '</svg>';
  }
  var CoinFlip = {
    mount: function (node, p) {
      p = p || {};
      var root = el('div', 'aluma-coin' + (p.compact ? ' aluma-coin--compact' : ''));
      root.innerHTML =
        '<div class="aluma-coin__stage"><div class="aluma-coin__shadow"></div><div class="aluma-coin__coin">' +
        '<div class="aluma-coin__face aluma-coin__face--face">' + coinSide('face') + '</div>' +
        '<div class="aluma-coin__face aluma-coin__face--pile">' + coinSide('pile') + '</div>' +
        '</div></div>' +
        '<div class="aluma-coin__side">' +
        '<div class="aluma-coin__lbl">Résultat</div><div class="aluma-coin__val" aria-live="polite">—</div>' +
        '<div class="aluma-coin__hist" aria-label="Derniers tirages"></div>' +
        '<div class="aluma-coin__stats"></div>' +
        '<button type="button" class="aluma-coin__btn">Relancer</button>' +
        '<div class="aluma-coin__note">Tirage par Python · secrets</div></div>';
      node.innerHTML = '';
      node.appendChild(root);
      var coin = root.querySelector('.aluma-coin__coin'), shadow = root.querySelector('.aluma-coin__shadow');
      var val = root.querySelector('.aluma-coin__val'), hist = root.querySelector('.aluma-coin__hist'), stats = root.querySelector('.aluma-coin__stats');
      var btn = root.querySelector('.aluma-coin__btn');
      var rot = 0, busy = false, history = (p.history || []).slice(-8), raf = 0;
      function draw() {
        hist.innerHTML = history.slice(-8).map(function (h) { return '<span class="aluma-coin__chip aluma-coin__chip--' + h + '">' + (h === 'pile' ? 'P' : 'F') + '</span>'; }).join('');
        var nP = history.filter(function (h) { return h === 'pile'; }).length;
        stats.textContent = 'PILE ' + nP + ' · FACE ' + (history.length - nP);
      }
      function flip(result) {
        if (busy) return;
        busy = true; btn.disabled = true; val.textContent = '…'; root.classList.add('is-flipping');
        var turns = reduced ? 0 : 5, base = Math.ceil(rot / 360) * 360;
        var end = base + turns * 360 + (result === 'pile' ? 180 : 0), start = rot, t0 = performance.now(), D = reduced ? 1 : 1700;
        (function step(now) {
          var t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 3);
          rot = start + (end - start) * e;
          var y = -Math.sin(Math.PI * t) * 70;
          coin.style.transform = 'translateY(' + y.toFixed(1) + 'px) rotateX(' + rot.toFixed(1) + 'deg) rotateY(' + (Math.sin(t * Math.PI * 2) * 8).toFixed(1) + 'deg)';
          shadow.style.transform = 'scale(' + (1 - Math.sin(Math.PI * t) * 0.45).toFixed(3) + ')';
          if (t < 1) raf = requestAnimationFrame(step);
          else {
            busy = false; btn.disabled = false; root.classList.remove('is-flipping');
            val.textContent = result === 'pile' ? 'Pile' : 'Face';
            history.push(result); draw();
            if (p.onResult) p.onResult(result);
          }
        })(t0);
      }
      btn.addEventListener('click', function () {
        if (p.onRequest) Promise.resolve(p.onRequest()).then(flip); else flip(randomSide());
      });
      draw();
      if (p.result) setTimeout(function () { flip(p.result); }, p.delay == null ? 500 : p.delay);
      return { el: root, flip: flip, destroy: function () { cancelAnimationFrame(raf); } };
    }
  };

  /* ---------- DocReader : lecteur de documents Word ou PDF (pages rendues en images par Python, ou HTML) ---------- */
  var PAGE_W = 595, PAGE_H = 842;
  var DOC_DEMO = (function () {
    var lorem = function (s) { return '<p>' + s + '</p>'; };
    return {
      name: 'Les volcans d’Auvergne', kind: 'docx', version: 'v2',
      annotations: [{ page: 2, x: 548, y: 300, text: 'Relecture : paragraphe sans source' }],
      pages: [
        '<div class="aluma-paper__kicker">Document · Aluma</div><h1>Les volcans d’Auvergne</h1><div class="aluma-paper__meta">Produit le 26 novembre 2026 · 4 pages · 6 sources</div>' +
        '<figure><img src="{{IMAGE}}" alt=""><figcaption>Figure 1 — Vue d’illustration (image générée).</figcaption></figure>' +
        lorem('La Chaîne des Puys aligne près de quatre-vingts volcans sur une trentaine de kilomètres, à l’ouest de Clermont-Ferrand. Leur jeunesse relative explique des formes encore très lisibles : cônes de scories, dômes, maars et coulées.') +
        lorem('Ce document présente la formation de la chaîne, ses grands sites et la manière de les visiter.'),
        '<h2>1. Une chaîne de volcans jeunes</h2>' +
        lorem('Les éruptions de la chaîne se sont étalées sur des dizaines de milliers d’années. Elles ont donné naissance à plusieurs types d’édifices, que l’on distingue encore facilement dans le paysage.') +
        '<ul><li><b>Cônes de scories</b> : projections accumulées autour du cratère.</li><li><b>Dômes</b> : lave visqueuse qui s’est figée sur place.</li><li><b>Maars</b> : cratères d’explosion, souvent occupés par un lac.</li></ul>' +
        lorem('Le site a été inscrit au patrimoine mondial avec la faille de Limagne, qui raconte l’ouverture du fossé voisin.') +
        lorem('Les sols volcaniques, riches et bien drainés, ont façonné l’agriculture et l’élevage de la région.'),
        '<h2>2. Les grands sites</h2>' +
        '<table><thead><tr><th>Site</th><th>Type</th><th>Altitude</th></tr></thead><tbody>' +
        '<tr><td>Puy de Dôme</td><td>Dôme</td><td>1 465 m</td></tr><tr><td>Puy de Pariou</td><td>Cône</td><td>1 209 m</td></tr>' +
        '<tr><td>Puy de Côme</td><td>Cône</td><td>1 253 m</td></tr><tr><td>Puy de Lassolas</td><td>Cône égueulé</td><td>1 187 m</td></tr></tbody></table>' +
        lorem('Le Puy de Dôme domine l’ensemble ; on y monte à pied ou par un train à crémaillère. Le Puy de Pariou montre un cratère presque parfait, visible depuis son sentier.'),
        '<h2>Sources</h2><ol class="aluma-paper__src"><li>Chaîne des Puys — encyclopédie en ligne</li><li>Patrimoine mondial — fiche du site</li><li>Parc naturel régional des Volcans d’Auvergne</li><li>Observatoire de physique du globe</li><li>Office de tourisme du Puy de Dôme</li><li>Carte géologique au 1/50 000</li></ol>' +
        '<div class="aluma-paper__foot">Sources écrites par Python à partir des pages lues · relecture 4b</div>'
      ]
    };
  })();
  var DocReader = {
    demo: DOC_DEMO,
    mount: function (node, p) {
      p = p || {};
      var d = p.pages ? p : DOC_DEMO, pages = d.pages, ann = d.annotations || [];
      var root = el('div', 'aluma-doc' + (p.compact ? ' aluma-doc--compact' : ''));
      var kind = (d.kind || 'docx').toUpperCase();
      root.innerHTML =
        '<div class="aluma-doc__bar">' +
        '<span class="aluma-doc__kind aluma-doc__kind--' + esc(kind.toLowerCase()) + '">' + esc(kind) + '</span>' +
        '<span class="aluma-doc__name">' + esc(d.name || 'Document') + '</span>' +
        (d.version ? '<span class="aluma-doc__ver">' + esc(d.version) + '</span>' : '') +
        '<span class="aluma-doc__sp"></span>' +
        '<button type="button" data-a="moins" aria-label="Réduire">' + mIcon('moins') + '</button><span class="aluma-doc__zoom">100 %</span>' +
        '<button type="button" data-a="plus" aria-label="Agrandir">' + mIcon('plus') + '</button>' +
        '<span class="aluma-doc__pg"><b>1</b> / ' + pages.length + '</span></div>' +
        '<div class="aluma-doc__body"><div class="aluma-doc__thumbs"></div><div class="aluma-doc__view"></div></div>';
      node.innerHTML = '';
      node.appendChild(root);
      var view = root.querySelector('.aluma-doc__view'), thumbs = root.querySelector('.aluma-doc__thumbs');
      var pgEl = root.querySelector('.aluma-doc__pg b'), zEl = root.querySelector('.aluma-doc__zoom');
      function paper(c) { return typeof c === 'string' ? c.replace('{{IMAGE}}', SAMPLE_IMAGE) : '<img class="aluma-paper__img" src="' + esc(c.src) + '" alt="' + esc(c.alt || '') + '">'; }
      pages.forEach(function (c, i) {
        var pins = ann.filter(function (a) { return a.page === i + 1; }).map(function (a, k) {
          return '<span class="aluma-doc__pin" style="left:' + a.x + 'px;top:' + a.y + 'px" tabindex="0" data-note="' + esc(a.text) + '">' + (k + 1) + '</span>';
        }).join('');
        view.insertAdjacentHTML('beforeend', '<div class="aluma-doc__page" data-n="' + (i + 1) + '"><div class="aluma-paper" style="width:' + PAGE_W + 'px;height:' + PAGE_H + 'px">' + paper(c) + pins + '</div><span class="aluma-doc__num">' + (i + 1) + '</span></div>');
        thumbs.insertAdjacentHTML('beforeend', '<button type="button" class="aluma-doc__thumb" data-n="' + (i + 1) + '" aria-label="Page ' + (i + 1) + '"><div class="aluma-paper" style="width:' + PAGE_W + 'px;height:' + PAGE_H + 'px">' + paper(c) + '</div><span>' + (i + 1) + '</span></button>');
      });
      var zoom = 1, cur = 1;
      function layout() {
        var avail = view.clientWidth - 32; if (avail <= 0) return;
        var s = Math.min(1.6, avail / PAGE_W) * zoom;
        view.querySelectorAll('.aluma-doc__page').forEach(function (pg) {
          pg.style.width = (PAGE_W * s) + 'px'; pg.style.height = (PAGE_H * s) + 'px';
          pg.firstChild.style.transform = 'scale(' + s + ')';
        });
        var ts = 88 / PAGE_W;
        thumbs.querySelectorAll('.aluma-doc__thumb').forEach(function (t) { t.firstChild.style.transform = 'scale(' + ts + ')'; });
        zEl.textContent = Math.round(s * 100) + ' %';
      }
      function setCur(n) {
        cur = n; pgEl.textContent = n;
        thumbs.querySelectorAll('.aluma-doc__thumb').forEach(function (t) { t.classList.toggle('is-active', +t.getAttribute('data-n') === n); });
      }
      view.addEventListener('scroll', function () {
        var best = 1, top = view.scrollTop + view.clientHeight * 0.3;
        view.querySelectorAll('.aluma-doc__page').forEach(function (pg) { if (pg.offsetTop <= top) best = +pg.getAttribute('data-n'); });
        if (best !== cur) setCur(best);
      });
      function goTo(n) { var pg = view.querySelector('.aluma-doc__page[data-n="' + n + '"]'); if (pg) view.scrollTo({ top: pg.offsetTop - 12, behavior: reduced ? 'auto' : 'smooth' }); setCur(n); }
      thumbs.addEventListener('click', function (e) { var t = e.target.closest('.aluma-doc__thumb'); if (t) goTo(+t.getAttribute('data-n')); });
      root.querySelector('.aluma-doc__bar').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        zoom = Math.max(0.5, Math.min(2.5, zoom * (b.getAttribute('data-a') === 'plus' ? 1.2 : 1 / 1.2))); layout();
      });
      var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(layout) : null;
      if (ro) ro.observe(view);
      layout(); setCur(1);
      if (p.page) setTimeout(function () { goTo(p.page); }, p.delay || 0);
      return { el: root, goTo: goTo, setZoom: function (z) { zoom = z; layout(); }, destroy: function () { if (ro) ro.disconnect(); } };
    }
  };

  /* ---------- HomeView : plan 3D de la maison et état des appareils (Home Assistant) ---------- */
  var HOME_DEMO = {
    size: [12, 9], height: 2.5,
    rooms: [
      { id: 'salon', name: 'Salon', box: [0, 0, 6, 5] }, { id: 'cuisine', name: 'Cuisine', box: [6, 0, 9.5, 4] },
      { id: 'entree', name: 'Entrée', box: [9.5, 0, 12, 4] }, { id: 'couloir', name: 'Couloir', box: [6, 4, 12, 5] },
      { id: 'chambre', name: 'Chambre', box: [0, 5, 5, 9] }, { id: 'bureau', name: 'Bureau', box: [5, 5, 9, 9] },
      { id: 'sdb', name: 'Salle de bain', box: [9, 5, 12, 9] }
    ],
    devices: [
      { id: 'light.salon', name: 'Lampe du salon', room: 'salon', type: 'lumiere', pos: [2.6, 2.3, 2.4], state: 'actif', value: 'Allumée · 70 %', since: 'depuis 18 h 42' },
      { id: 'light.lampadaire', name: 'Lampadaire', room: 'salon', type: 'lumiere', pos: [5.3, 1.6, 0.7], state: 'inactif', value: 'Éteint', since: 'depuis ce matin' },
      { id: 'media.tv', name: 'Télévision', room: 'salon', type: 'media', pos: [0.3, 1.0, 2.6], state: 'inactif', value: 'En veille', since: '' },
      { id: 'media.enceinte', name: 'Enceinte', room: 'salon', type: 'media', pos: [0.6, 1.1, 0.5], state: 'actif', value: 'Lecture · SoundCloud', since: 'depuis 12 min' },
      { id: 'climate.salon', name: 'Thermostat', room: 'salon', type: 'thermostat', pos: [5.8, 1.5, 4.7], state: 'actif', value: '20,5 °C → 21 °C · chauffe', since: '' },
      { id: 'light.cuisine', name: 'Plafonnier cuisine', room: 'cuisine', type: 'lumiere', pos: [7.8, 2.4, 2], state: 'actif', value: 'Allumé', since: 'depuis 19 h 05' },
      { id: 'switch.four', name: 'Four', room: 'cuisine', type: 'prise', pos: [9.2, 0.9, 0.6], state: 'inactif', value: 'Éteint', since: '' },
      { id: 'lock.entree', name: 'Porte d’entrée', room: 'entree', type: 'porte', pos: [11.9, 1.1, 2], state: 'alerte', value: 'Déverrouillée', since: 'depuis 4 min' },
      { id: 'sensor.fumee', name: 'Détecteur de fumée', room: 'couloir', type: 'capteur', pos: [9, 2.45, 4.5], state: 'capteur', value: 'RAS · pile 82 %', since: '' },
      { id: 'cover.chambre', name: 'Volet de la chambre', room: 'chambre', type: 'volet', pos: [0.05, 1.5, 7], state: 'inactif', value: 'Fermé', since: 'depuis 21 h' },
      { id: 'light.chevet', name: 'Lampe de chevet', room: 'chambre', type: 'lumiere', pos: [1.1, 0.7, 8.4], state: 'inactif', value: 'Éteinte', since: '' },
      { id: 'switch.pc', name: 'PC principal', room: 'bureau', type: 'prise', pos: [7.4, 0.9, 8.4], state: 'actif', value: 'Allumé · Aluma en ligne', since: '' },
      { id: 'light.bureau', name: 'Lampe du bureau', room: 'bureau', type: 'lumiere', pos: [8.5, 1.0, 8.6], state: 'actif', value: 'Allumée · 40 %', since: '' },
      { id: 'sensor.humidite', name: 'Humidité', room: 'sdb', type: 'capteur', pos: [11.5, 2.0, 7], state: 'capteur', value: '62 %', since: '' }
    ]
  };
  var HOME_STATES = { actif: 'Allumé', inactif: 'Éteint', alerte: 'Alerte', capteur: 'Capteur' };
  var HomeView = {
    demo: HOME_DEMO,
    mount: function (node, p) {
      p = p || {};
      var H = p.rooms ? p : HOME_DEMO, rooms = H.rooms, devices = H.devices, size = H.size || [12, 9], WH = H.height || 2.5;
      var root = el('div', 'aluma-home');
      var nAct = devices.filter(function (x) { return x.state === 'actif'; }).length, nAl = devices.filter(function (x) { return x.state === 'alerte'; }).length;
      root.innerHTML = '<div class="aluma-home__view"></div><div class="aluma-home__labels"></div>' +
        '<div class="aluma-home__hud"><b>MAISON</b> · ' + nAct + ' ALLUMÉS' + (nAl ? ' · <span class="aluma-home__al">' + nAl + ' ALERTE' + (nAl > 1 ? 'S' : '') + '</span>' : '') + '</div>' +
        '<div class="aluma-home__legend"><span><i class="is-actif"></i>Allumé</span><span><i class="is-inactif"></i>Éteint</span><span><i class="is-alerte"></i>Alerte</span><span><i class="is-capteur"></i>Capteur</span></div>' +
        '<div class="aluma-home__hint">' + (window.THREE ? 'GLISSER POUR TOURNER · MOLETTE POUR ZOOMER' : 'PLAN 2D · 3D INDISPONIBLE') + '</div>' +
        '<div class="aluma-home__tip" role="tooltip"></div>';
      node.innerHTML = '';
      node.appendChild(root);
      var viewEl = root.querySelector('.aluma-home__view'), labelsEl = root.querySelector('.aluma-home__labels'), tip = root.querySelector('.aluma-home__tip');
      var roomById = {}; rooms.forEach(function (r) { roomById[r.id] = r; });
      function showTip(dv, x, y) {
        if (!dv) { tip.style.opacity = 0; return; }
        tip.innerHTML = '<div class="aluma-home__tipHead"><i class="is-' + dv.state + '"></i>' + esc(dv.name) + '</div>' +
          '<div class="aluma-home__tipVal">' + esc(dv.value) + '</div>' +
          '<div class="aluma-home__tipMeta">' + esc((roomById[dv.room] || {}).name || '') + (dv.since ? ' · ' + esc(dv.since) : '') + ' · ' + esc(dv.id) + '</div>';
        var w = root.clientWidth;
        tip.style.left = Math.min(x + 14, w - 250) + 'px'; tip.style.top = Math.max(8, y - 10) + 'px'; tip.style.opacity = 1;
      }
      var C = { actif: tok('maison-actif', '#ffb347'), inactif: tok('encre-muette', '#9a9a9f'), alerte: tok('rouge', '#ff0000'), capteur: tok('maison-capteur', '#7fb2ff'),
        sol: tok('surface-200', '#16161a'), ligne: tok('encre-muette', '#9a9a9f'), encre: tok('encre', '#f2f0ed'), grille: tok('ligne', '#2a2a30'), survol: tok('rouge-profond', '#4a0810') };
      var api = { el: root };

      if (!window.THREE) { // repli : plan 2D en SVG, mêmes survols
        var K = 40, svg = '<svg class="aluma-home__svg" viewBox="-20 -20 ' + (size[0] * K + 40) + ' ' + (size[1] * K + 40) + '">';
        rooms.forEach(function (r) { var b = r.box; svg += '<rect class="aluma-home__room" data-room="' + r.id + '" x="' + b[0] * K + '" y="' + b[1] * K + '" width="' + (b[2] - b[0]) * K + '" height="' + (b[3] - b[1]) * K + '"/><text x="' + ((b[0] + b[2]) / 2 * K) + '" y="' + ((b[1] + b[3]) / 2 * K) + '" class="aluma-home__rlabel">' + esc(r.name.toUpperCase()) + '</text>'; });
        devices.forEach(function (dv, i) { svg += '<circle class="aluma-home__dot is-' + dv.state + '" data-i="' + i + '" cx="' + dv.pos[0] * K + '" cy="' + dv.pos[2] * K + '" r="7"/>'; });
        viewEl.innerHTML = svg + '</svg>';
        viewEl.addEventListener('mousemove', function (e) {
          var c = e.target.closest('.aluma-home__dot'), rb = root.getBoundingClientRect();
          showTip(c ? devices[+c.getAttribute('data-i')] : null, e.clientX - rb.left, e.clientY - rb.top);
        });
        viewEl.addEventListener('mouseleave', function () { showTip(null); });
        api.destroy = function () {};
        return api;
      }

      var T = window.THREE;
      var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      viewEl.appendChild(renderer.domElement);
      var scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 0.1, 200);
      var center = new T.Vector3(size[0] / 2, 0.6, size[1] / 2), yaw = -0.75, pitch = 0.82, dist = Math.max(size[0], size[1]) * 1.55, spin = !reduced;
      function camUpdate() {
        cam.position.set(center.x + dist * Math.cos(pitch) * Math.sin(yaw), center.y + dist * Math.sin(pitch), center.z + dist * Math.cos(pitch) * Math.cos(yaw));
        cam.lookAt(center);
      }
      var grid = new T.GridHelper(Math.max(size[0], size[1]) * 2.4, 48, C.grille, C.grille);
      grid.position.set(center.x, -0.02, center.z); grid.material.transparent = true; grid.material.opacity = 0.5; scene.add(grid);
      var floors = [];
      rooms.forEach(function (r) {
        var b = r.box, w = b[2] - b[0], d = b[3] - b[1];
        var fl = new T.Mesh(new T.PlaneGeometry(w - 0.06, d - 0.06), new T.MeshBasicMaterial({ color: C.sol, transparent: true, opacity: 0.92 }));
        fl.rotation.x = -Math.PI / 2; fl.position.set(b[0] + w / 2, 0, b[1] + d / 2); fl.userData.room = r; scene.add(fl); floors.push(fl);
        var walls = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w, WH, d)), new T.LineBasicMaterial({ color: C.ligne, transparent: true, opacity: 0.45 }));
        walls.position.set(b[0] + w / 2, WH / 2, b[1] + d / 2); scene.add(walls);
        var glass = new T.Mesh(new T.BoxGeometry(w, WH, d), new T.MeshBasicMaterial({ color: C.ligne, transparent: true, opacity: 0.035, depthWrite: false, side: T.DoubleSide }));
        glass.position.copy(walls.position); scene.add(glass);
      });
      var outline = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(size[0], WH, size[1])), new T.LineBasicMaterial({ color: C.encre, transparent: true, opacity: 0.85 }));
      outline.position.set(size[0] / 2, WH / 2, size[1] / 2); scene.add(outline);
      // halo des appareils : texture radiale dessinée une fois
      var cv = document.createElement('canvas'); cv.width = cv.height = 64;
      var g2 = cv.getContext('2d'), gr = g2.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g2.fillStyle = gr; g2.fillRect(0, 0, 64, 64);
      var glowTex = new T.CanvasTexture(cv), hits = [], markers = [];
      devices.forEach(function (dv) {
        var col = new T.Color(C[dv.state] || C.inactif), grp = new T.Group(), y = dv.pos[1];
        grp.position.set(dv.pos[0], 0, dv.pos[2]);
        var core = new T.Mesh(new T.SphereGeometry(0.13, 20, 12), new T.MeshBasicMaterial({ color: col })); core.position.y = y; grp.add(core);
        var halo = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: dv.state === 'inactif' ? 0.25 : 0.85, blending: T.AdditiveBlending, depthWrite: false }));
        halo.scale.set(1.1, 1.1, 1); halo.position.y = y; grp.add(halo);
        var stem = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0, 0, 0), new T.Vector3(0, y, 0)]), new T.LineBasicMaterial({ color: col, transparent: true, opacity: 0.4 })); grp.add(stem);
        var ring = new T.Mesh(new T.RingGeometry(0.2, 0.26, 32), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.7, side: T.DoubleSide }));
        ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; grp.add(ring);
        var hit = new T.Mesh(new T.SphereGeometry(0.45, 8, 6), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
        hit.position.y = y; hit.userData.device = dv; grp.add(hit); hits.push(hit);
        scene.add(grp); markers.push({ dv: dv, core: core, halo: halo, ring: ring });
      });
      // étiquettes des pièces (HTML projeté)
      var labels = rooms.map(function (r) {
        var l = el('span', 'aluma-home__label', esc(r.name)); labelsEl.appendChild(l);
        return { el: l, v: new T.Vector3((r.box[0] + r.box[2]) / 2, 0.05, (r.box[1] + r.box[3]) / 2) };
      });
      var W = 1, Hh = 1;
      function resize() { W = viewEl.clientWidth || 1; Hh = viewEl.clientHeight || 1; renderer.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); }
      var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null; if (ro) ro.observe(viewEl);
      // interactions : glisser = tourner, molette = zoom, survol = état
      var ray = new T.Raycaster(), mouse = new T.Vector2(), drag = null, hoverRoom = null;
      renderer.domElement.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch }; spin = false; renderer.domElement.setPointerCapture(e.pointerId); });
      renderer.domElement.addEventListener('pointerup', function () { drag = null; });
      renderer.domElement.addEventListener('wheel', function (e) { e.preventDefault(); spin = false; dist = Math.max(8, Math.min(40, dist * (e.deltaY > 0 ? 1.08 : 0.93))); }, { passive: false });
      renderer.domElement.addEventListener('pointerleave', function () { showTip(null); setHoverRoom(null); });
      function setHoverRoom(r) {
        if (hoverRoom === r) return; hoverRoom = r;
        floors.forEach(function (f) { f.material.color.set(f.userData.room === r ? C.survol : C.sol); });
        labels.forEach(function (l, i) { l.el.classList.toggle('is-hover', rooms[i] === r); });
      }
      renderer.domElement.addEventListener('pointermove', function (e) {
        var rb = renderer.domElement.getBoundingClientRect(), x = e.clientX - rb.left, y = e.clientY - rb.top;
        if (drag) { yaw = drag.yaw - (e.clientX - drag.x) * 0.008; pitch = Math.max(0.25, Math.min(1.45, drag.pitch + (e.clientY - drag.y) * 0.006)); showTip(null); return; }
        mouse.set(x / rb.width * 2 - 1, -(y / rb.height) * 2 + 1); ray.setFromCamera(mouse, cam);
        var h = ray.intersectObjects(hits, false)[0];
        var dv = h ? h.object.userData.device : null;
        renderer.domElement.style.cursor = dv ? 'pointer' : 'grab';
        showTip(dv, x, y);
        var f = dv ? null : ray.intersectObjects(floors, false)[0];
        setHoverRoom(dv ? roomById[dv.room] : f ? f.object.userData.room : null);
      });
      var raf = 0, t0 = performance.now(), v = new T.Vector3();
      (function frame(now) {
        var t = (now - t0) / 1000;
        if (spin) yaw += 0.0012;
        camUpdate();
        markers.forEach(function (m) {
          if (m.dv.state === 'alerte' && !reduced) { var s = 1.1 + 0.5 * (0.5 + 0.5 * Math.sin(t * 5)); m.halo.scale.set(s, s, 1); m.ring.scale.setScalar(1 + 0.4 * (0.5 + 0.5 * Math.sin(t * 5))); }
        });
        renderer.render(scene, cam);
        labels.forEach(function (l) { v.copy(l.v).project(cam); l.el.style.transform = 'translate(-50%,-50%) translate(' + ((v.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - v.y) / 2 * Hh).toFixed(1) + 'px)'; });
        raf = requestAnimationFrame(frame);
      })(t0);
      resize();
      api.setState = function (id, state, value) {
        devices.forEach(function (dv, i) { if (dv.id !== id) return; dv.state = state; if (value) dv.value = value; var col = new T.Color(C[state] || C.inactif); markers[i].core.material.color = col; markers[i].halo.material.color = col; markers[i].ring.material.color = col; });
      };
      api.destroy = function () { cancelAnimationFrame(raf); if (ro) ro.disconnect(); renderer.dispose(); };
      return api;
    }
  };

  /* ---------- MusicPlayer : bandeau de musique (SoundCloud, lecteur officiel côté assistant) ---------- */
  var MUSIC_ICONS = {
    prec: '<path d="M6 5v14M19 5l-10 7 10 7z"/>', suiv: '<path d="M18 5v14M5 5l10 7-10 7z"/>',
    lecture: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M7 5v14M17 5v14"/>',
    coeur: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    volume: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    liste: '<path d="M4 6h12M4 12h12M4 18h8M19 14v6M16 17h6"/>', fermer: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function muIcon(k, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="round" aria-hidden="true">' + MUSIC_ICONS[k] + '</svg>'; }
  function fmtTime(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function artwork(seed) {
    var h = [355, 200, 28][seed % 3];
    return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx=".3" cy=".25" r="1"><stop offset="0" stop-color="hsl(' + h + ',60%,30%)"/><stop offset=".55" stop-color="#2a0508"/><stop offset="1" stop-color="#050507"/></radialGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="40" cy="38" r="15" fill="none" stroke="#ff0000" stroke-width="1.5"/><circle cx="40" cy="38" r="9" fill="none" stroke="#ff0000" stroke-opacity=".5"/><circle cx="40" cy="38" r="2.5" fill="#f2f0ed"/></svg>');
  }
  var MUSIC_DEMO = {
    playlist: 'Nuit calme', source: 'SoundCloud',
    tracks: [
      { title: 'Low Tide', artist: 'Mira Okon', duration: 232 },
      { title: 'Ferrous', artist: 'Aster Vale', duration: 198 },
      { title: 'Signal Fade', artist: 'Kōji Ren', duration: 254 }
    ]
  };
  var MusicPlayer = {
    demo: MUSIC_DEMO,
    mount: function (node, p) {
      p = p || {};
      var d = p.tracks ? p : MUSIC_DEMO, tracks = d.tracks, idx = p.index || 0, pos = p.position == null ? 84 : p.position, playing = p.playing !== false, liked = false;
      var N = p.compact ? 48 : 96;
      var root = el('div', 'aluma-music' + (p.compact ? ' aluma-music--compact' : ''));
      root.innerHTML =
        '<img class="aluma-music__art" alt="">' +
        '<div class="aluma-music__info"><div class="aluma-music__title"></div><div class="aluma-music__artist"></div></div>' +
        '<div class="aluma-music__ctrl">' +
        '<button type="button" data-a="prec" aria-label="Morceau précédent">' + muIcon('prec') + '</button>' +
        '<button type="button" data-a="lecture" class="aluma-music__play" aria-label="Lecture ou pause"></button>' +
        '<button type="button" data-a="suiv" aria-label="Morceau suivant">' + muIcon('suiv') + '</button></div>' +
        '<div class="aluma-music__wave"><span class="aluma-music__t aluma-music__t--pos">0:00</span><div class="aluma-music__bars" role="slider" aria-label="Position dans le morceau" tabindex="0"></div><span class="aluma-music__t aluma-music__t--dur">0:00</span></div>' +
        '<div class="aluma-music__side">' +
        '<span class="aluma-music__eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
        '<span class="aluma-music__src">' + esc((d.source || 'SoundCloud').toUpperCase()) + ' · ' + esc(d.playlist || '') + '</span>' +
        '<button type="button" data-a="coeur" aria-label="J’aime">' + muIcon('coeur') + '</button>' +
        '<button type="button" data-a="liste" aria-label="Liste de lecture">' + muIcon('liste') + '</button></div>';
      node.innerHTML = '';
      node.appendChild(root);
      var $ = function (q) { return root.querySelector(q); };
      var barsEl = $('.aluma-music__bars'), playBtn = $('.aluma-music__play'), posEl = $('.aluma-music__t--pos'), durEl = $('.aluma-music__t--dur');
      var bars = [];
      function wave(seed) {
        barsEl.innerHTML = ''; bars = [];
        for (var i = 0; i < N; i++) {
          var x = i / N, h = 0.25 + 0.55 * Math.abs(Math.sin(i * 0.37 + seed) * Math.sin(i * 0.11 + seed * 2)) + 0.2 * Math.abs(Math.sin(i * 1.7 + seed));
          h *= 0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, x * 1.2 + 0.05));
          var b = document.createElement('i'); b.style.height = Math.round(Math.min(1, h) * 100) + '%'; barsEl.appendChild(b); bars.push(b);
        }
      }
      function load(i) {
        idx = (i + tracks.length) % tracks.length; var t = tracks[idx];
        $('.aluma-music__title').textContent = t.title; $('.aluma-music__artist').textContent = t.artist;
        $('.aluma-music__art').src = t.artwork || artwork(idx + 3);
        durEl.textContent = fmtTime(t.duration); wave(idx * 1.7 + 0.4); paint();
      }
      function paint() {
        var t = tracks[idx], f = pos / t.duration, k = Math.floor(f * N);
        bars.forEach(function (b, i) { b.className = i < k ? 'is-played' : ''; });
        posEl.textContent = fmtTime(pos);
        barsEl.setAttribute('aria-valuenow', Math.round(f * 100));
      }
      function setPlaying(v) {
        playing = v; root.classList.toggle('is-playing', v);
        playBtn.innerHTML = muIcon(v ? 'pause' : 'lecture', 20);
        if (p.onPlay) p.onPlay(v);
      }
      var timer = setInterval(function () {
        if (!playing) return;
        pos += 1;
        if (pos >= tracks[idx].duration) { pos = 0; load(idx + 1); } else paint();
      }, 1000);
      barsEl.addEventListener('click', function (e) { var r = barsEl.getBoundingClientRect(); pos = (e.clientX - r.left) / r.width * tracks[idx].duration; paint(); });
      barsEl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { pos = Math.max(0, Math.min(tracks[idx].duration - 1, pos + (e.key === 'ArrowRight' ? 5 : -5))); paint(); } });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var a = b.getAttribute('data-a');
        if (a === 'lecture') setPlaying(!playing);
        else if (a === 'suiv') { pos = 0; load(idx + 1); }
        else if (a === 'prec') { if (pos > 5) pos = 0; else load(idx - 1); pos = 0; paint(); }
        else if (a === 'coeur') { liked = !liked; b.classList.toggle('is-on', liked); }
      });
      load(idx); setPlaying(playing);
      return { el: root, play: function () { setPlaying(true); }, pause: function () { setPlaying(false); }, next: function () { pos = 0; load(idx + 1); }, destroy: function () { clearInterval(timer); } };
    }
  };

  /* ---------- Weather : météo (outil `weather`, Open-Meteo, codes WMO traduits par Python) ---------- */
  function wmoIcon(code) {
    if (code === 0) return 'soleil';
    if (code <= 2) return 'eclaircies';
    if (code === 3) return 'nuages';
    if (code === 45 || code === 48) return 'brouillard';
    if (code >= 51 && code <= 57) return 'bruine';
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'pluie';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'neige';
    if (code >= 95) return 'orage';
    return 'nuages';
  }
  var CLOUD = 'M7 18h10.5a4 4 0 0 0 .6-7.96A5.5 5.5 0 0 0 7.6 9.1 4.5 4.5 0 0 0 7 18z';
  // icône de l'état du ciel ; night = lune à la place du soleil
  function weatherIcon(code, size, still, night) {
    var k = code === 'aucun' ? 'aucun' : wmoIcon(code), s = size || 24, a = still || reduced ? '' : ' aluma-wx--anim';
    var sun = function (cx, cy, r) {
      if (night && r < 4) { cx -= 2.5; cy -= 2.5; r += 0.6; }
      if (night) return '<path class="aluma-wx__moon" d="M' + (cx + 1) + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + (cx + r) + ' ' + (cy + 1) + 'A' + (r * 0.8) + ' ' + (r * 0.8) + ' 0 0 1 ' + (cx + 1) + ' ' + (cy - r) + 'z"/>' +
        (r > 4 ? '<circle class="aluma-wx__star" cx="' + (cx + r + 2.5) + '" cy="' + (cy - r) + '" r=".7"/><circle class="aluma-wx__star" cx="' + (cx - r - 1.5) + '" cy="' + (cy + r - 1) + '" r=".5"/>' : '');
      var rays = '';
      for (var i = 0; i < 8; i++) { var t = i * Math.PI / 4; rays += '<line x1="' + (cx + Math.cos(t) * (r + 2)).toFixed(2) + '" y1="' + (cy + Math.sin(t) * (r + 2)).toFixed(2) + '" x2="' + (cx + Math.cos(t) * (r + 4.2)).toFixed(2) + '" y2="' + (cy + Math.sin(t) * (r + 4.2)).toFixed(2) + '"/>'; }
      return '<g class="aluma-wx__sun" style="transform-origin:' + cx + 'px ' + cy + 'px"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/><g class="aluma-wx__rays">' + rays + '</g></g>';
    };
    var cloud = function (dx, dy, cls) { return '<path class="aluma-wx__cloud' + (cls || '') + '" d="' + CLOUD + '" transform="translate(' + dx + ' ' + dy + ')"/>'; };
    var drops = function (n, cls) { var o = ''; for (var i = 0; i < n; i++) o += '<line class="' + cls + '" style="animation-delay:' + (-i * 0.35) + 's" x1="' + (8.5 + i * 3.5) + '" y1="19.5" x2="' + (7.5 + i * 3.5) + '" y2="22"/>'; return o; };
    var flakes = function () { var o = ''; for (var i = 0; i < 3; i++) o += '<circle class="aluma-wx__flake" style="animation-delay:' + (-i * 0.6) + 's" cx="' + (8.5 + i * 3.7) + '" cy="20.5" r="0.9"/>'; return o; };
    var body = {
      soleil: sun(12, 12, 4.2),
      eclaircies: sun(9, 8, 3) + cloud(1.5, 1.5),
      nuages: cloud(-2.2, -2.5, ' is-back') + cloud(0.5, 0),
      brouillard: cloud(0, -3) + '<g class="aluma-wx__fog"><line x1="4" y1="18.5" x2="20" y2="18.5"/><line x1="6" y1="21.5" x2="18" y2="21.5"/></g>',
      bruine: cloud(0, -3) + drops(3, 'aluma-wx__drop is-light'),
      pluie: cloud(0, -3) + drops(3, 'aluma-wx__drop'),
      neige: cloud(0, -3) + flakes(),
      orage: cloud(0, -3) + '<path class="aluma-wx__bolt" d="M12.5 15.5l-2.5 4h3l-2 4"/>',
      aucun: cloud(0, -1, ' is-off') + '<line class="aluma-wx__slash" x1="4" y1="4" x2="20" y2="20"/>'
    }[k];
    return '<svg class="aluma-wx aluma-wx--' + k + a + (night ? ' is-night' : '') + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' + body + '</svg>';
  }
  var WEATHER_DEMO = {
    status: 'ok', updated: '14:20', isDay: true,
    place: { name: 'Chamonix', region: 'Auvergne-Rhône-Alpes', country: 'France' },
    now: { temp: -2, code: 2, label: 'Éclaircies', feels: -6 },
    today: { min: -6, max: 3, prob: 20, rain: 0.4, wind: 12, gust: 28, dir: 315 },
    hourly: [
      { h: '14 h', t: -2, p: 10, code: 2 }, { h: '15 h', t: -1, p: 10, code: 2 }, { h: '16 h', t: 1, p: 15, code: 2 }, { h: '17 h', t: 3, p: 20, code: 3 },
      { h: '18 h', t: 2, p: 25, code: 3 }, { h: '19 h', t: 1, p: 40, code: 71 }, { h: '20 h', t: 0, p: 55, code: 71 }, { h: '21 h', t: -1, p: 60, code: 73 },
      { h: '22 h', t: -2, p: 45, code: 73 }, { h: '23 h', t: -3, p: 30, code: 3 }, { h: '0 h', t: -4, p: 20, code: 3 }, { h: '1 h', t: -5, p: 10, code: 2 }
    ],
    days: [
      { day: 'Ven. 4', code: 73, label: 'Neige modérée', min: -4, max: 1, prob: 80, rain: 6, wind: 22 },
      { day: 'Sam. 5', code: 3, label: 'Couvert', min: -6, max: 0, prob: 20, rain: 0.4, wind: 10 },
      { day: 'Dim. 6', code: 0, label: 'Ciel dégagé', min: -8, max: 2, prob: 0, rain: 0, wind: 8 },
      { day: 'Lun. 7', code: 61, label: 'Pluie faible', min: -1, max: 5, prob: 60, rain: 3.2, wind: 18 },
      { day: 'Mar. 8', code: 45, label: 'Brouillard', min: -3, max: 3, prob: 10, rain: 0, wind: 6 }
    ],
    source: 'Open-Meteo (données Météo-France) · CC BY 4.0'
  };
  function deg(v) { return (v < 0 ? '−' : '') + Math.abs(Math.round(v)) + '°'; }
  function num(v) { return String(v).replace('.', ','); }
  var WIND_DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  function hexRgb(c) { var m = /^#?([0-9a-f]{6})$/i.exec((c || '').trim()); return m ? [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)] : [128, 128, 128]; }
  // courbe heure par heure : température (une seule échelle) + bande séparée de risque de pluie
  function hourlyChart(hours, night) {
    var n = hours.length, W = 300, H = 118, top = 12, base = 70, rainTop = 80, rainBot = 100;
    var ts = hours.map(function (h) { return h.t; }), lo = Math.min.apply(null, ts), hi = Math.max.apply(null, ts);
    if (hi - lo < 4) { var m = (hi + lo) / 2; lo = m - 2; hi = m + 2; }
    var X = function (i) { return 8 + (W - 16) * i / (n - 1); }, Y = function (t) { return top + (base - top) * (1 - (t - lo) / (hi - lo)); };
    var line = hours.map(function (h, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(h.t).toFixed(1); }).join('');
    var s = '<svg class="aluma-weather__chart" viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Température et risque de pluie, heure par heure">';
    s += '<line class="aluma-w-chart__grid" x1="0" x2="' + W + '" y1="' + top + '" y2="' + top + '"/><line class="aluma-w-chart__base" x1="0" x2="' + W + '" y1="' + base + '" y2="' + base + '"/>';
    s += '<path class="aluma-w-chart__area" d="' + line + 'L' + X(n - 1) + ',' + base + 'L' + X(0) + ',' + base + 'Z"/><path class="aluma-w-chart__line" d="' + line + '"/>';
    s += '<circle class="aluma-w-chart__end" r="4" cx="' + X(0) + '" cy="' + Y(hours[0].t) + '"/>';
    var bw = Math.max(3, (W - 16) / n - 6);
    hours.forEach(function (h, i) {
      var bh = (rainBot - rainTop) * (h.p || 0) / 100;
      s += '<rect class="aluma-weather__rain" x="' + (X(i) - bw / 2).toFixed(1) + '" y="' + (rainBot - bh).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, bh).toFixed(1) + '" rx="1.5"/>';
      if (i % 3 === 0) s += '<text class="aluma-w-chart__lbl" x="' + X(i) + '" y="' + (H - 4) + '" text-anchor="' + (i === 0 ? 'start' : 'middle') + '">' + esc(h.h) + '</text>';
    });
    s += '<text class="aluma-weather__band" x="' + W + '" y="' + (rainTop - 2) + '" text-anchor="end">PLUIE %</text>';
    s += '<text class="aluma-weather__band" x="' + W + '" y="' + (top - 3) + '" text-anchor="end">' + deg(hi) + '</text>';
    s += '<line class="aluma-w-chart__cross" x1="0" x2="0" y1="' + top + '" y2="' + rainBot + '" style="opacity:0"/>';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="transparent"/></svg>';
    return { svg: s, X: X, Y: Y, W: W, H: H };
  }
  var Weather = {
    demo: WEATHER_DEMO, icon: weatherIcon,
    mount: function (node, p) {
      p = p || {};
      var d = p.place ? p : Object.assign({}, WEATHER_DEMO, p.status ? { status: p.status, error: p.error } : {});
      var night = d.isDay === false, compact = !!p.compact;
      var root = el('div', 'aluma-weather' + (compact ? ' aluma-weather--compact' : '') + (night ? ' is-night' : ''));
      var head = '<div class="aluma-weather__top"><div class="aluma-weather__place"><span class="aluma-weather__city">' + esc(d.place.name) + '</span>' +
        '<span class="aluma-weather__region">' + esc([d.place.region, d.place.country].filter(Boolean).join(', ')) + '</span></div>' +
        '<div class="aluma-weather__upd' + (d.status === 'erreur' ? ' is-off' : '') + '"><i></i>MAJ ' + esc(d.status === 'erreur' ? ((d.error && d.error.last) || '—') : (d.updated || '—')) + '</div></div>';
      if (d.status === 'erreur') {
        var er = d.error || {};
        root.classList.add('is-error');
        root.innerHTML = head + '<div class="aluma-weather__err">' + weatherIcon('aucun', 56, true) +
          '<div><b>Pas de réponse</b><p>Le service météo ne répond pas. ' + (er.last ? 'Dernière mise à jour : ' + esc(er.last) + '.' : '') + '</p>' +
          '<span class="aluma-weather__why">' + esc(er.reason || 'OPEN-METEO · DÉLAI DÉPASSÉ (10 S)') + '</span>' +
          '<button type="button" class="aluma-weather__retry">Réessayer</button></div></div>' +
          '<div class="aluma-weather__src">' + esc(d.source || 'Open-Meteo · CC BY 4.0') + '</div>';
        node.innerHTML = ''; node.appendChild(root);
        root.querySelector('.aluma-weather__retry').addEventListener('click', function () { if (p.onRetry) p.onRetry(); });
        return { el: root, destroy: function () {} };
      }
      var n = d.now, t = d.today || {}, days = (d.days || []).slice(0, p.ndays || 7);
      var all = days.concat([{ min: t.min, max: t.max }]), lo = Math.min.apply(null, all.map(function (x) { return x.min; })), hi = Math.max.apply(null, all.map(function (x) { return x.max; }));
      var span = Math.max(1, hi - lo), pct = function (v) { return ((v - lo) / span * 100).toFixed(1); };
      var cold = hexRgb(tok('maison-capteur', '#7fb2ff')), warm = hexRgb(tok('maison-actif', '#ffb347'));
      function tint(v) { var f = Math.max(0, Math.min(1, (v + 10) / 35)); return 'rgb(' + cold.map(function (c, i) { return Math.round(c + (warm[i] - c) * f); }).join(',') + ')'; }
      var dir = t.dir == null ? '' : WIND_DIRS[Math.round(((t.dir % 360) + 360) % 360 / 45) % 8];
      var html = head +
        '<div class="aluma-weather__now">' + weatherIcon(n.code, compact ? 52 : 60, false, night) +
        '<div class="aluma-weather__temp">' + deg(n.temp) + '</div>' +
        '<div class="aluma-weather__nowtxt"><b>' + esc(n.label) + '</b>' + (n.feels != null ? '<span>Ressenti ' + deg(n.feels) + '</span>' : '') + '</div></div>' +
        '<div class="aluma-weather__stats">' +
        '<div><span>Min · Max</span><b><em style="color:' + tint(t.min) + '">' + deg(t.min) + '</em> / <em style="color:' + tint(t.max) + '">' + deg(t.max) + '</em></b></div>' +
        '<div><span>Pluie</span><b class="is-rain">' + (t.prob || 0) + ' %</b><small>' + num(t.rain || 0) + ' mm</small></div>' +
        '<div><span>Vent</span><b>' + (t.wind || 0) + ' <small>km/h</small>' + (t.dir == null ? '' : '<svg class="aluma-weather__arrow" viewBox="0 0 12 12" width="12" height="12" style="transform:rotate(' + (t.dir + 180) + 'deg)" aria-hidden="true"><path d="M6 1v10M2.5 4.5L6 1l3.5 3.5"/></svg>') + '</b><small>' + esc(dir) + (t.gust ? ' · raf. ' + t.gust : '') + '</small></div></div>';
      var chart = null;
      if (d.hourly && d.hourly.length > 1 && !compact) {
        chart = hourlyChart(d.hourly, night);
        html += '<div class="aluma-weather__plot">' + chart.svg + '<div class="aluma-w-chart__tip" role="tooltip"></div></div>';
      }
      if (days.length) {
        html += compact
          ? '<div class="aluma-weather__cases">' + days.slice(0, 3).map(function (x) {
            return '<div title="' + esc(x.label) + '"><span>' + esc(x.day.split(' ')[0]) + '</span>' + weatherIcon(x.code, 22, true) + '<b>' + deg(x.max) + '</b><small>' + deg(x.min) + '</small>' + (x.prob >= 20 ? '<em>' + x.prob + ' %</em>' : '<em></em>') + '</div>';
          }).join('') + '</div>'
          : '<ul class="aluma-weather__days">' + days.map(function (x) {
            return '<li title="' + esc(x.label) + (x.rain ? ' · ' + num(x.rain) + ' mm' : '') + ' · vent ' + x.wind + ' km/h">' +
              '<span class="aluma-weather__day">' + esc(x.day) + '</span>' + weatherIcon(x.code, 20, true) +
              '<span class="aluma-weather__prob">' + (x.prob >= 20 ? x.prob + ' %' : '') + '</span>' +
              '<span class="aluma-weather__min">' + deg(x.min) + '</span>' +
              '<span class="aluma-weather__range"><i class="aluma-weather__bar" style="left:' + pct(x.min) + '%;right:' + (100 - pct(x.max)) + '%;background:linear-gradient(90deg,' + tint(x.min) + ',' + tint(x.max) + ')"></i></span>' +
              '<span class="aluma-weather__max">' + deg(x.max) + '</span></li>';
          }).join('') + '</ul>';
      }
      html += '<div class="aluma-weather__src">' + esc(d.source || 'Open-Meteo · CC BY 4.0') + '</div>';
      root.innerHTML = html;
      node.innerHTML = '';
      node.appendChild(root);
      if (chart) {
        var plot = root.querySelector('.aluma-weather__plot'), svg = plot.querySelector('svg'), tip = plot.querySelector('.aluma-w-chart__tip'), cross = plot.querySelector('.aluma-w-chart__cross');
        svg.addEventListener('mousemove', function (e) {
          var b = svg.getBoundingClientRect(), x = (e.clientX - b.left) * chart.W / b.width, best = 0, bd = 1e9;
          d.hourly.forEach(function (h, i) { var dd = Math.abs(chart.X(i) - x); if (dd < bd) { bd = dd; best = i; } });
          var h = d.hourly[best];
          tip.innerHTML = '<b>' + esc(h.h) + '</b> ' + deg(h.t) + ' · pluie ' + (h.p || 0) + ' %';
          tip.style.left = (chart.X(best) / chart.W * 100) + '%'; tip.style.top = (chart.Y(h.t) / chart.H * 100) + '%'; tip.style.opacity = 1;
          cross.setAttribute('x1', chart.X(best)); cross.setAttribute('x2', chart.X(best)); cross.style.opacity = 1;
        });
        svg.addEventListener('mouseleave', function () { tip.style.opacity = 0; cross.style.opacity = 0; });
      }
      return { el: root, destroy: function () {} };
    }
  };

  /* ---------- Clock : horloge (cadran + heure numérique) ---------- */
  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  function pad2(v) { return String(v).padStart(2, '0'); }
  var Clock = {
    // texte court pour les relevés : « 14:32 · JEU. 3 DÉC. »
    text: function (dt) {
      dt = dt || new Date();
      return pad2(dt.getHours()) + ':' + pad2(dt.getMinutes()) + ' · ' + JOURS[dt.getDay()].slice(0, 3).toUpperCase() + '. ' + dt.getDate() + ' ' + MOIS[dt.getMonth()].slice(0, 3).toUpperCase().replace('É', 'É') + '.';
    },
    mount: function (node, p) {
      p = p || {};
      var id = 'aluma-clock-' + (++uid), ticks = '';
      for (var i = 0; i < 60; i++) {
        var a = i * 6 * Math.PI / 180, major = i % 5 === 0, r1 = major ? 41 : 44;
        ticks += '<line class="' + (major ? 'is-major' : '') + '" x1="' + (50 + Math.sin(a) * r1).toFixed(2) + '" y1="' + (50 - Math.cos(a) * r1).toFixed(2) + '" x2="' + (50 + Math.sin(a) * 47).toFixed(2) + '" y2="' + (50 - Math.cos(a) * 47).toFixed(2) + '"/>';
      }
      var root = el('div', 'aluma-clock' + (p.compact ? ' aluma-clock--compact' : ''));
      root.innerHTML =
        '<svg class="aluma-clock__dial" viewBox="0 0 100 100" aria-hidden="true">' +
        '<circle class="aluma-clock__face" cx="50" cy="50" r="48"/>' +
        '<g class="aluma-clock__ticks">' + ticks + '</g>' +
        '<g class="aluma-clock__nums"><text x="50" y="26">12</text><text x="76" y="53">3</text><text x="50" y="80">6</text><text x="24" y="53">9</text></g>' +
        '<path class="aluma-clock__sec" d=""/>' +
        '<line class="aluma-clock__h" x1="50" y1="50" x2="50" y2="30"/>' +
        '<line class="aluma-clock__m" x1="50" y1="50" x2="50" y2="18"/>' +
        '<circle class="aluma-clock__tip" r="2.2" cx="50" cy="5"/>' +
        '<circle class="aluma-clock__pin" cx="50" cy="50" r="2.6"/></svg>' +
        '<div class="aluma-clock__txt"><div class="aluma-clock__time" aria-live="off"><span class="aluma-clock__hm">--:--</span><span class="aluma-clock__s">:--</span></div>' +
        '<div class="aluma-clock__date"></div>' +
        (p.alarm || p.zone !== false ? '<div class="aluma-clock__meta">' + (p.alarm ? '<span><i></i>Réveil ' + esc(p.alarm) + '</span>' : '') + '<span class="aluma-clock__zone"></span></div>' : '') +
        '</div>';
      node.innerHTML = '';
      node.appendChild(root);
      var $ = function (q) { return root.querySelector(q); };
      var hEl = $('.aluma-clock__h'), mEl = $('.aluma-clock__m'), secEl = $('.aluma-clock__sec'), tipEl = $('.aluma-clock__tip'), zoneEl = $('.aluma-clock__zone');
      function hand(line, deg, len) { var a = deg * Math.PI / 180; line.setAttribute('x2', (50 + Math.sin(a) * len).toFixed(2)); line.setAttribute('y2', (50 - Math.cos(a) * len).toFixed(2)); }
      function tick() {
        var dt = p.now ? p.now() : new Date(), H = dt.getHours(), M = dt.getMinutes(), S = dt.getSeconds();
        $('.aluma-clock__hm').textContent = pad2(H) + ':' + pad2(M);
        $('.aluma-clock__s').textContent = ':' + pad2(S);
        var date = JOURS[dt.getDay()] + ' ' + dt.getDate() + ' ' + MOIS[dt.getMonth()];
        $('.aluma-clock__date').textContent = date.charAt(0).toUpperCase() + date.slice(1);
        if (zoneEl) { var off = -dt.getTimezoneOffset() / 60; zoneEl.textContent = (p.place || 'Paris') + ' · UTC' + (off >= 0 ? '+' : '−') + Math.abs(off); }
        hand(hEl, (H % 12 + M / 60) * 30, 22); hand(mEl, (M + S / 60) * 6, 33);
        var a = S * 6 * Math.PI / 180, x = 50 + Math.sin(a) * 47, y = 50 - Math.cos(a) * 47;
        secEl.setAttribute('d', S === 0 ? '' : 'M50,3 A47,47 0 ' + (S > 30 ? 1 : 0) + ',1 ' + x.toFixed(2) + ',' + y.toFixed(2));
        tipEl.setAttribute('cx', x.toFixed(2)); tipEl.setAttribute('cy', y.toFixed(2));
      }
      tick();
      var timer = 0, start = setTimeout(function () { tick(); timer = setInterval(tick, 1000); }, 1000 - (Date.now() % 1000));
      return { el: root, destroy: function () { clearTimeout(start); clearInterval(timer); } };
    }
  };

  /* ---------- Widgets ---------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function chartBody(body, d) {
    var pts = d.points || [], n = pts.length, Wd = 268, Hd = 112, pl = 4, pr = 4, pt = 10, pb = 18;
    var max = d.max || Math.max.apply(null, pts.map(function (q) { return q.y; })) * 1.15 || 1;
    var head = '';
    if (d.value != null) head = '<div class="aluma-w-chart__head"><span class="aluma-w-chart__value">' + esc(d.value) + '</span>' + (d.delta ? '<span class="aluma-w-chart__delta">' + esc(d.delta) + '</span>' : '') + '</div>';
    var X = function (i) { return d.kind === 'bar' ? pl + (Wd - pl - pr) * (i + 0.5) / n : pl + (Wd - pl - pr) * i / (n - 1); };
    var Y = function (v) { return pt + (Hd - pt - pb) * (1 - v / max); };
    var s = '<svg class="aluma-w-chart__svg" viewBox="0 0 ' + Wd + ' ' + Hd + '" width="100%" role="img" aria-label="' + esc(d.title || 'Graphique') + '">';
    for (var gl = 0; gl <= 2; gl++) { var gy = pt + (Hd - pt - pb) * gl / 2; s += '<line class="aluma-w-chart__grid" x1="0" x2="' + Wd + '" y1="' + gy + '" y2="' + gy + '"/>'; }
    if (d.kind === 'bar') {
      var bw = (Wd - pl - pr) / n - 6;
      pts.forEach(function (q, i) {
        var x = X(i) - bw / 2, y = Y(q.y), h = Hd - pb - y, r = Math.min(4, h);
        s += '<path class="aluma-w-chart__bar" data-i="' + i + '" d="M' + x + ',' + (Hd - pb) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + y + ' ' + (x + bw) + ',' + (y + r) + 'V' + (Hd - pb) + 'Z"/>';
      });
    } else {
      var line = pts.map(function (q, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(q.y).toFixed(1); }).join('');
      s += '<path class="aluma-w-chart__area" d="' + line + 'L' + X(n - 1) + ',' + (Hd - pb) + 'L' + X(0) + ',' + (Hd - pb) + 'Z"/>';
      s += '<path class="aluma-w-chart__line" d="' + line + '"/>';
      s += '<circle class="aluma-w-chart__end" r="4" cx="' + X(n - 1) + '" cy="' + Y(pts[n - 1].y) + '"/>';
    }
    s += '<line class="aluma-w-chart__base" x1="0" x2="' + Wd + '" y1="' + (Hd - pb) + '" y2="' + (Hd - pb) + '"/>';
    pts.forEach(function (q, i) { if (d.kind !== 'bar' && n > 5 && i % 2) return; s += '<text class="aluma-w-chart__lbl" x="' + X(i) + '" y="' + (Hd - 4) + '" text-anchor="' + (d.kind === 'bar' ? 'middle' : (i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle')) + '">' + esc(q.x) + '</text>'; });
    s += '<line class="aluma-w-chart__cross" x1="0" x2="0" y1="' + pt + '" y2="' + (Hd - pb) + '" style="opacity:0"/>';
    s += '<rect class="aluma-w-chart__hit" x="0" y="0" width="' + Wd + '" height="' + Hd + '" fill="transparent"/></svg>';
    body.innerHTML = head + '<div class="aluma-w-chart__plot">' + s + '<div class="aluma-w-chart__tip" role="tooltip"></div></div>';
    var svg = body.querySelector('svg'), tip = body.querySelector('.aluma-w-chart__tip'), cross = body.querySelector('.aluma-w-chart__cross');
    function hide() { tip.style.opacity = 0; cross.style.opacity = 0; body.querySelectorAll('.aluma-w-chart__bar').forEach(function (b) { b.classList.remove('is-dim'); }); }
    svg.addEventListener('mousemove', function (e) {
      var b = svg.getBoundingClientRect(), x = (e.clientX - b.left) * Wd / b.width, best = 0, bd = 1e9;
      for (var i = 0; i < n; i++) { var dd = Math.abs(X(i) - x); if (dd < bd) { bd = dd; best = i; } }
      tip.innerHTML = '<b>' + esc(pts[best].x) + '</b> ' + esc(pts[best].y) + (d.unit ? ' ' + esc(d.unit) : '');
      tip.style.left = (X(best) / Wd * 100) + '%'; tip.style.top = (Y(pts[best].y) / Hd * 100) + '%'; tip.style.opacity = 1;
      if (d.kind === 'bar') body.querySelectorAll('.aluma-w-chart__bar').forEach(function (bb, k) { bb.classList.toggle('is-dim', k !== best); });
      else { cross.setAttribute('x1', X(best)); cross.setAttribute('x2', X(best)); cross.style.opacity = 1; }
    });
    svg.addEventListener('mouseleave', hide);
  }
  function mins(hm) { var a = hm.split(':'); return +a[0] * 60 + +a[1]; }
  function agendaBody(body, d) {
    var from = (d.from || 8) * 60, to = (d.to || 19) * 60, H = d.height || 300;
    var Y = function (m) { return (m - from) / (to - from) * H; };
    var s = '<div class="aluma-w-agenda__day">' + esc(d.day || '') + '</div><div class="aluma-w-agenda__grid" style="height:' + H + 'px">';
    for (var h = from; h <= to; h += 60) s += '<div class="aluma-w-agenda__hour" style="top:' + Y(h) + 'px"><span>' + (h / 60) + ' h</span></div>';
    (d.events || []).forEach(function (ev) {
      var a = mins(ev.start), b = mins(ev.end), now = d.now ? mins(d.now) : -1;
      var on = now >= a && now < b;
      s += '<div class="aluma-w-agenda__ev' + (on ? ' is-now' : '') + '" style="top:' + Y(a) + 'px;height:' + Math.max(18, Y(b) - Y(a) - 3) + 'px">' +
        '<span class="aluma-w-agenda__t">' + esc(ev.start) + '</span> <span class="aluma-w-agenda__title">' + esc(ev.title) + '</span>' +
        (ev.place && Y(b) - Y(a) > 36 ? '<span class="aluma-w-agenda__place">' + esc(ev.place) + '</span>' : '') + '</div>';
    });
    if (d.now) s += '<div class="aluma-w-agenda__now" style="top:' + Y(mins(d.now)) + 'px" title="' + esc(d.now) + '"></div>';
    body.innerHTML = s + '</div>';
  }
  function imageBody(body, d) {
    body.innerHTML = '<figure class="aluma-w-image"><div class="aluma-w-image__frame"><img src="' + esc(d.src || '') + '" alt="' + esc(d.alt || d.caption || '') + '"/></div>' +
      (d.caption ? '<figcaption>' + esc(d.caption) + (d.meta ? '<span>' + esc(d.meta) + '</span>' : '') + '</figcaption>' : '') + '</figure>';
  }
  function statBody(body, d) {
    body.innerHTML = '<div class="aluma-w-stat"><div class="aluma-w-stat__value">' + esc(d.value) + (d.unit ? '<small>' + esc(d.unit) + '</small>' : '') + '</div>' +
      (d.sub ? '<div class="aluma-w-stat__sub">' + esc(d.sub) + '</div>' : '') +
      (d.items ? '<ul class="aluma-w-stat__list">' + d.items.map(function (it) { return '<li><span>' + esc(it[0]) + '</span><b>' + esc(it[1]) + '</b></li>'; }).join('') + '</ul>' : '') + '</div>';
  }
  function mapBody(body, d) {
    body.innerHTML = '<div class="aluma-w-map"></div>';
    var host = body.firstChild, tries = 0;
    (function wait() {
      if (host.isConnected && host.clientHeight > 0) {
        body.mapView = body.view = MapView.mount(host, { compact: true, card: d.card, places: d.places, route: d.route, lakes: d.lakes, land: d.land, autoFly: d.autoFly == null ? 1400 : d.autoFly });
      } else if (tries++ < 300) requestAnimationFrame(wait);
    })();
  }
  // les vues lourdes (carte, document, maison) attendent d'être dans la page avec une taille
  function whenSized(host, fn) {
    var tries = 0;
    (function wait() { if (host.isConnected && host.clientHeight > 0 && host.clientWidth > 0) fn(); else if (tries++ < 300) requestAnimationFrame(wait); })();
  }
  function coinBody(body, d) { body.view = CoinFlip.mount(body, { result: d.result, history: d.history, compact: true, delay: 700 }); }
  function docBody(body, d) {
    body.innerHTML = '<div class="aluma-w-fill"></div>';
    whenSized(body.firstChild, function () { body.view = DocReader.mount(body.firstChild, { pages: d.pages, name: d.name, kind: d.kind, version: d.version, annotations: d.annotations, page: d.page, delay: 900, compact: body.clientWidth < 520 }); });
  }
  function homeBody(body, d) {
    body.innerHTML = '<div class="aluma-w-fill"></div>';
    whenSized(body.firstChild, function () { body.view = HomeView.mount(body.firstChild, d.rooms ? d : {}); });
  }
  function musicBody(body, d) { body.view = MusicPlayer.mount(body, { tracks: d.tracks, playlist: d.playlist, source: d.source, index: d.index, position: d.position, playing: d.playing, compact: d.compact }); }
  function weatherBody(body, d) { body.view = Weather.mount(body, Object.assign({}, d.place ? d : {}, { status: d.status, error: d.error, compact: !!d.compact, ndays: d.ndays || 3, onRetry: d.onRetry })); }
  function clockBody(body, d) { body.view = Clock.mount(body, { alarm: d.alarm, place: d.place, compact: true }); }
  var RENDER = { clock: clockBody, weather: weatherBody, music: musicBody, chart: chartBody, agenda: agendaBody, image: imageBody, stat: statBody, map: mapBody, coin: coinBody, document: docBody, maison: homeBody };
  var TYPE_ICON = { clock: 'horloge', weather: 'meteo', music: 'musique', chart: 'graphique', agenda: 'agenda', image: 'image', stat: 'chiffre', map: 'carte', coin: 'piece', document: 'fichiers', maison: 'maison' };
  var wcount = 0;
  var Widget = {
    create: function (spec) {
      spec = spec || {};
      var w = el('article', 'aluma-widget');
      w.setAttribute('data-type', spec.type || 'stat');
      w.setAttribute('aria-label', spec.title || '');
      if (spec.width) w.style.width = spec.width + 'px';
      var code = spec.code || ('W-' + String(++wcount).padStart(2, '0'));
      w.innerHTML = '<span class="aluma-widget__c aluma-widget__c--tl"></span><span class="aluma-widget__c aluma-widget__c--tr"></span><span class="aluma-widget__c aluma-widget__c--bl"></span><span class="aluma-widget__c aluma-widget__c--br"></span>' +
        '<header class="aluma-widget__head">' + icon(TYPE_ICON[spec.type] || 'chiffre', 16) + '<span class="aluma-widget__title">' + esc(spec.title || '') + '</span><span class="aluma-widget__code">' + esc(code) + '</span>' +
        '<button type="button" class="aluma-widget__close" aria-label="Fermer">' + icon('fermer', 14) + '</button></header><div class="aluma-widget__body"></div>';
      (RENDER[spec.type] || statBody)(w.querySelector('.aluma-widget__body'), spec);
      return w;
    },
    mount: function (node, spec) { var w = Widget.create(spec); w.classList.add('is-open'); node.appendChild(w); return { el: w }; }
  };

  /* ---------- WidgetLayer : widgets qui s'ouvrent et se ferment autour de l'oiseau ---------- */
  var TOP = 'top:var(--aluma-layer-top,150px)', BOT = 'bottom:var(--aluma-layer-bottom,56px)', MID = 'left:calc(50% - 150px)';
  var SLOTS = {
    'gauche-haut': { side: 'g', css: 'left:0;' + TOP, cells: ['gh'] },
    'gauche-bas': { side: 'g', css: 'left:0;' + BOT, cells: ['gb'] },
    'droite-haut': { side: 'd', css: 'right:0;' + TOP, cells: ['dh'] },
    'droite-bas': { side: 'd', css: 'right:0;' + BOT, cells: ['db'] },
    'gauche': { side: 'g', css: 'left:0;' + TOP, cells: ['gh', 'gb'] },
    'droite': { side: 'd', css: 'right:0;' + TOP, cells: ['dh', 'db'] },
    // cases du centre : seulement quand l'oiseau est rangé en haut à droite
    'centre-haut': { side: 'c', css: MID + ';' + TOP, cells: ['ch'], docked: true },
    'centre-bas': { side: 'c', css: MID + ';' + BOT, cells: ['cb'], docked: true },
    'centre': { side: 'c', css: MID + ';' + TOP, cells: ['ch', 'cb'], docked: true },
    // grande zone centre + droite (carte) : toute la hauteur
    'large': { side: 'c', css: MID + ';right:0;width:auto;' + TOP + ';' + BOT, cells: ['ch', 'cb', 'dh', 'db'], docked: true },
    // bandeau pleine largeur en bas (musique) : les cases du bas remontent pour lui laisser la place
    'bandeau': { side: 'c', css: 'left:0;right:0;width:auto;bottom:var(--aluma-banner-bottom,56px)', cells: ['bandeau'], banner: true }
  };
  var WidgetLayer = {
    slots: SLOTS,
    mount: function (node, p) {
      p = p || {};
      var root = el('div', 'aluma-layer');
      root.innerHTML = '<svg class="aluma-layer__links" aria-hidden="true"></svg>';
      node.appendChild(root);
      var links = root.querySelector('.aluma-layer__links');
      var open = {}, docked = false;
      function occupied(slot) {
        var s = SLOTS[slot];
        if (s.docked && !docked) return true;
        for (var id in open) {
          var o = SLOTS[open[id].slot];
          for (var i = 0; i < s.cells.length; i++) if (o.cells.indexOf(s.cells[i]) >= 0) return true;
        }
        return false;
      }
      function pick(spec) {
        if (spec.slot && !occupied(spec.slot)) return spec.slot;
        var order = spec.type === 'music' ? ['bandeau'] : spec.type === 'weather' ? (spec.compact ? ['droite-haut', 'gauche-haut', 'centre-haut', 'droite-bas', 'gauche-bas', 'centre-bas'] : ['droite', 'gauche', 'centre']) : spec.type === 'map' ? ['large'] : (spec.type === 'document' || spec.type === 'maison') ? ['large', 'droite', 'gauche'] : spec.type === 'agenda' ? ['gauche', 'droite', 'centre']
          : docked ? ['centre-haut', 'droite-haut', 'centre-bas', 'droite-bas', 'gauche-haut', 'gauche-bas']
          : ['droite-haut', 'gauche-haut', 'droite-bas', 'gauche-bas'];
        for (var i = 0; i < order.length; i++) if (!occupied(order[i])) return order[i];
        return null;
      }
      function drawLinks() {
        var rb = root.getBoundingClientRect();
        links.setAttribute('viewBox', '0 0 ' + rb.width + ' ' + rb.height);
        var c = p.center ? p.center() : { x: rb.width / 2, y: rb.height / 2, r: 140 };
        var html = '';
        for (var id in open) {
          var b = open[id].el.getBoundingClientRect();
          var L = b.left - rb.left, R = b.right - rb.left, T = b.top - rb.top, B = b.bottom - rb.top;
          var x1 = Math.max(L, Math.min(c.x, R)), y1 = Math.max(T, Math.min(c.y, B));
          if (x1 > L && x1 < R && y1 > T && y1 < B) continue;
          var ang = Math.atan2(y1 - c.y, x1 - c.x), x2 = c.x + Math.cos(ang) * c.r, y2 = c.y + Math.sin(ang) * c.r;
          html += '<path class="aluma-layer__link" d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ',' + y2.toFixed(1) + '"/>' +
            '<circle class="aluma-layer__node" cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3"/><rect class="aluma-layer__node" x="' + (x1 - 3).toFixed(1) + '" y="' + (y1 - 3).toFixed(1) + '" width="6" height="6"/>';
        }
        links.innerHTML = html;
      }
      var api = {
        el: root,
        open: function (spec) {
          if (spec.id && open[spec.id]) api.close(spec.id, true);
          var slot = pick(spec);
          if (!slot) return null;
          var id = spec.id || ('w' + Math.random().toString(36).slice(2, 7));
          var w = Widget.create(spec);
          w.style.cssText += ';' + SLOTS[slot].css;
          w.setAttribute('data-side', SLOTS[slot].side);
          root.appendChild(w);
          open[id] = { el: w, slot: slot };
          if (SLOTS[slot].banner) root.style.setProperty('--aluma-layer-bottom', '156px');
          w.querySelector('.aluma-widget__close').addEventListener('click', function () { api.close(id); });
          requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('is-open'); drawLinks(); }); });
          return id;
        },
        close: function (id, instant) {
          var o = open[id];
          if (!o) return;
          delete open[id];
          if (SLOTS[o.slot].banner) root.style.removeProperty('--aluma-layer-bottom');
          o.el.classList.remove('is-open');
          drawLinks();
          setTimeout(function () { var b = o.el.querySelector('.aluma-widget__body'); if (b && b.view && b.view.destroy) b.view.destroy(); o.el.remove(); }, instant ? 0 : 450);
        },
        closeAll: function () { Object.keys(open).forEach(function (id) { api.close(id); }); },
        isOpen: function (id) { return !!open[id]; },
        count: function () { return Object.keys(open).length; },
        // l'oiseau rangé libère les cases du centre ; en le recentrant, ces widgets se ferment
        setDocked: function (v) {
          docked = !!v;
          if (!docked) for (var id in open) if (SLOTS[open[id].slot].docked) api.close(id);
        },
        relayout: drawLinks
      };
      if (typeof ResizeObserver === 'function') new ResizeObserver(drawLinks).observe(root);
      return api;
    }
  };

  /* ---------- Image d'exemple (générée, sans fichier externe) ---------- */
  var SAMPLE_IMAGE = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07070a"/><stop offset=".7" stop-color="#3a0a10"/><stop offset="1" stop-color="#8a1a14"/></linearGradient></defs>' +
    '<rect width="320" height="180" fill="url(#s)"/><circle cx="214" cy="112" r="26" fill="#ff5a3c" opacity=".9"/>' +
    '<path d="M0 128L52 82 86 104 128 58 176 110 214 86 262 120 320 92V180H0Z" fill="#141418"/>' +
    '<path d="M0 150L70 118 120 138 180 112 250 146 320 128V180H0Z" fill="#0a0a0d"/>' +
    '<path d="M128 58l10 12-6-2-4 6-4-6-6 2z" fill="#d8d4ce"/>' +
    '<path d="M150 150v-16l14-10 14 10v16z" fill="#1d1d22"/><rect x="160" y="138" width="5" height="6" fill="#ffb347"/><rect x="168" y="138" width="5" height="6" fill="#ffb347"/>' +
    '<g fill="#f2f0ed" opacity=".7"><circle cx="40" cy="22" r=".8"/><circle cx="90" cy="38" r=".7"/><circle cx="150" cy="16" r=".9"/><circle cx="276" cy="30" r=".8"/><circle cx="300" cy="58" r=".6"/></g></svg>');

  /* ---------- AssistantScreen ---------- */
  var AGENDA = { id: 'agenda', type: 'agenda', title: 'Emploi du temps', day: 'Jeudi 26 novembre', now: '14:20', from: 8, to: 19, events: [{ start: '09:00', end: '10:00', title: 'Point hebdo', place: 'Visio' }, { start: '11:30', end: '12:30', title: 'Déjeuner Clara', place: 'Le Comptoir' }, { start: '14:00', end: '15:30', title: 'Revue produit', place: 'Salle Orion' }, { start: '17:00', end: '17:45', title: 'Appel fournisseur' }] };
  var DEPENSES = { id: 'depenses', type: 'chart', kind: 'bar', title: 'Dépenses 7 jours', unit: '€', value: '286 €', delta: '−12 %', points: [{ x: 'L', y: 32 }, { x: 'M', y: 88 }, { x: 'M', y: 24 }, { x: 'J', y: 41 }, { x: 'V', y: 56 }, { x: 'S', y: 30 }, { x: 'D', y: 15 }] };
  var BUDGET = { id: 'budget', type: 'stat', title: 'Budget mensuel', value: '1 140', unit: '€ restants', sub: 'sur 1 600 € · 19 jours', items: [['Courses', '412 €'], ['Transport', '96 €']] };
  var PHOTO = { id: 'photo', type: 'image', title: 'Photo · Clara', src: SAMPLE_IMAGE, caption: 'Chalet des Aiguilles', meta: '08:12 · Chamonix' };
  var METEO = { id: 'meteo', type: 'weather', title: 'Météo', code: 'WX' };
  var HORLOGE = { id: 'horloge', type: 'clock', title: 'Horloge', code: 'CLK', alarm: '7 h 15' };
  var CARTE = { id: 'carte', type: 'map', title: 'Carte · trajet', code: 'MAP' };
  var PIECE = { id: 'piece', type: 'coin', title: 'Pile ou face', code: 'COIN', result: 'face' };
  var DOCU = { id: 'doc', type: 'document', title: 'Document · v2', code: 'DOC', page: 2 };
  var MAISON = { id: 'maison', type: 'maison', title: 'Maison · Home Assistant', code: 'HA' };
  var MUSIQUE = { id: 'musique', type: 'music', title: 'Musique', code: 'SC' };
  var DEMO = [
    { think: 1.6, text: "Bonsoir. Voici votre journée de jeudi : trois rendez-vous, dont la revue produit à 14 h avec l'équipe design.", close: ['musique'], open: [AGENDA] },
    { think: 1.4, text: 'Vos dépenses de la semaine baissent de 12 % : 286 € au total, surtout le mardi avec les courses.', open: [DEPENSES, BUDGET] },
    { think: 1.2, text: 'Et voici la photo du chalet que Clara vous a envoyée ce matin. À Chamonix, il fait −2 °C, avec de la neige ce soir.', dock: true, close: ['budget', 'depenses'], open: [PHOTO, METEO] },
    { think: 1.0, text: 'Je compile le rapport mensuel à partir de vos notes et de vos dépenses…', dock: false, close: ['photo', 'meteo', 'agenda'], task: 5.5, duration: 9500 },
    { think: 1.2, text: 'Rapport prêt. Je range l’oiseau pour vous montrer le tableau de bord de la semaine.', dock: true, open: [AGENDA, DEPENSES, METEO, BUDGET], duration: 9000 },
    { think: 1.2, text: 'Le chalet de Clara est à Chamonix : 1 h 10 de route depuis Annecy, par Cluses et Sallanches.', dock: true, close: ['depenses', 'meteo', 'budget', 'photo'], open: [CARTE], duration: 12000 },
    { think: 0.8, text: 'Pile ou face ? Je lance… c’est face.', dock: false, close: ['agenda', 'carte'], open: [PIECE, HORLOGE], duration: 7000 },
    { think: 1.0, text: 'Voici votre document « Les volcans d’Auvergne », version 2. La relecture signale un paragraphe sans source, page 2.', dock: true, close: ['piece', 'horloge'], open: [DOCU], duration: 10000 },
    { think: 1.0, text: 'La porte d’entrée est déverrouillée depuis 4 minutes. Le salon chauffe à 21 °C, deux lampes sont allumées.', dock: true, close: ['doc'], open: [MAISON], duration: 12000 },
    { think: 0.8, text: 'Je lance votre playlist « Nuit calme » sur SoundCloud.', dock: true, open: [MUSIQUE], duration: 9000 },
    { text: 'Je range tout. La musique continue. Autre chose pour ce soir ?', dock: false, close: ['agenda', 'depenses', 'photo', 'meteo', 'budget', 'carte', 'piece', 'horloge', 'doc', 'maison'], end: 'repos' }
  ];
  var MODES = [{ id: 'normal', label: 'Normal' }, { id: 'travail', label: 'Travail' }, { id: 'incognito', label: 'Incognito' }, { id: 'gaming', label: 'Gaming' }];
  var AssistantScreen = {
    modes: MODES,
    mount: function (node, p) {
      p = p || {};
      var modes = p.modes || MODES, mode = p.mode || modes[0].id;
      var root = el('div', 'aluma-screen');
      root.innerHTML =
        '<div class="aluma-screen__bg"></div>' +
        '<div class="aluma-screen__rail"></div>' +
        '<main class="aluma-screen__main">' +
        '<div class="aluma-screen__layer"></div>' +
        '<div class="aluma-screen__top"></div>' +
        '<div class="aluma-screen__orb" tabindex="0" role="button" aria-label="Ranger ou recentrer l’oiseau"><div class="aluma-agent"><i></i><b class="aluma-agent__name"></b><i></i></div><div class="aluma-screen__orbmount"></div></div>' +
        '<div class="aluma-screen__bottom">' +
        '<button type="button" class="aluma-screen__mic"><span class="aluma-screen__pulse"></span><span class="aluma-screen__micLabel">Activer le micro</span></button>' +
        '<span class="aluma-screen__hint">ESPACE · PARLER</span></div>' +
        '<div class="aluma-screen__hud aluma-screen__hud--tl"><b class="aluma-screen__clock"></b> · EN LIGNE</div>' +
        '<div class="aluma-screen__hud aluma-screen__hud--tr"><button type="button" class="aluma-screen__mode" title="Changer de mode">MODE · <b class="aluma-screen__modeName"></b><span class="aluma-screen__modeDot"></span></button></div>' +
        '<div class="aluma-screen__hud aluma-screen__hud--bl">MODÈLE · <b class="aluma-screen__model"></b></div>' +
        '<div class="aluma-screen__hud aluma-screen__hud--br">WIDGETS <span class="aluma-screen__count">00</span></div>' +
        '</main>';
      node.innerHTML = '';
      node.appendChild(root);
      ToolRail.mount(root.querySelector('.aluma-screen__rail'), { active: p.activeTool || 'micro', tools: p.tools });
      var agent = p.agent || AGENT_NAME;
      root.querySelector('.aluma-agent__name').textContent = agent;
      var bar = TranscriptBar.mount(root.querySelector('.aluma-screen__top'), { text: '', state: 'Réponse', typing: false, speaker: agent });
      var orbHost = root.querySelector('.aluma-screen__orb');
      var orb = VoiceOrb.mount(root.querySelector('.aluma-screen__orbmount'), { size: p.orbSize || 380, state: 'repos', label: 'Assistant ' + agent });
      var bgEl = root.querySelector('.aluma-screen__bg'), layerEl = root.querySelector('.aluma-screen__layer');
      function orbCenter(rel) {
        var b = orb.el.getBoundingClientRect(), r = rel.getBoundingClientRect();
        return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2, r: b.width * 0.36 };
      }
      var bg = Backdrop.mount(bgEl, { style: p.backdrop, level: orb.level, center: function () { return orbCenter(bgEl); } });
      var layer = WidgetLayer.mount(layerEl, { center: function () { return orbCenter(layerEl); } });

      // modèle et mode
      var modelEl = root.querySelector('.aluma-screen__model'), modeName = root.querySelector('.aluma-screen__modeName');
      function setModel(m) { modelEl.textContent = String(m).toUpperCase(); }
      function setMode(id) {
        mode = id; root.setAttribute('data-mode', id);
        var m = modes.filter(function (x) { return x.id === id; })[0];
        modeName.textContent = (m ? m.label : id).toUpperCase();
        if (p.onMode) p.onMode(id);
      }
      setModel(p.model || 'Qwen 3.5'); setMode(mode);
      root.querySelector('.aluma-screen__mode').addEventListener('click', function () {
        var i = modes.map(function (x) { return x.id; }).indexOf(mode);
        setMode(modes[(i + 1) % modes.length].id);
      });

      // l'oiseau se range en haut à droite
      var docked = false;
      function follow(ms) {
        var end = performance.now() + ms;
        (function f() { layer.relayout(); if (performance.now() < end) requestAnimationFrame(f); })();
      }
      function placeDock() {
        if (!docked) { orbHost.style.transform = ''; return; }
        var m = root.querySelector('.aluma-screen__main').getBoundingClientRect();
        var o = orbHost.getBoundingClientRect(), cur = orbHost.style.transform;
        orbHost.style.transition = 'none'; orbHost.style.transform = ''; o = orbHost.getBoundingClientRect(); orbHost.style.transform = cur;
        orbHost.offsetWidth; orbHost.style.transition = '';
        var target = p.dockSize || 132, s = target / o.width;
        var tx = (m.right - target / 2 - 8) - (o.left + o.width / 2), ty = (m.top + 22 + target / 2) - (o.top + o.height / 2);
        orbHost.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
      }
      function setDocked(v) {
        docked = !!v;
        root.classList.toggle('is-docked', docked);
        layer.setDocked(docked);
        placeDock();
        follow(900);
      }
      if (typeof ResizeObserver === 'function') new ResizeObserver(function () { placeDock(); }).observe(root);
      orbHost.addEventListener('click', function () { setDocked(!docked); });
      orbHost.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDocked(!docked); } });

      var countEl = root.querySelector('.aluma-screen__count');
      var clockEl = root.querySelector('.aluma-screen__clock');
      (function hudClock() { clockEl.textContent = Clock.text(); setTimeout(hudClock, 1000 - (Date.now() % 1000)); })();
      setInterval(function () { countEl.textContent = String(layer.count()).padStart(2, '0'); }, 300);

      var micBtn = root.querySelector('.aluma-screen__mic'), micLabel = root.querySelector('.aluma-screen__micLabel');
      var live = false;
      micBtn.addEventListener('click', function () {
        if (live) { orb.disconnect(); live = false; micLabel.textContent = 'Activer le micro'; bar.setState(''); return; }
        orb.connectMic().then(function () { live = true; micLabel.textContent = 'Couper le micro'; bar.setState('Écoute'); })
          .catch(function () { micLabel.textContent = 'Micro indisponible · simulation'; orb.setState('ecoute'); bar.setState('Écoute'); });
      });

      // démo : réflexion → réponse ou tâche → écoute
      var LABEL = { repos: '', ecoute: 'Écoute', reflexion: 'Réflexion', tache: 'Tâche en cours', reponse: 'Réponse' };
      function set(s) { orb.setState(s); bar.setState(LABEL[s]); }
      var script = p.script || DEMO, step = 0, timers = [];
      function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
      function run() {
        var s = script[step % script.length], t = 0;
        (s.close || []).forEach(function (id) { layer.close(id); });
        if (s.dock != null && !s.dock) setDocked(false);
        if (s.think) { set('reflexion'); t += s.think * 1000; }
        later(function () {
          if (s.dock) setDocked(true);
          set(s.task ? 'tache' : 'reponse');
          if (s.task) {
            var t0 = performance.now();
            orb.setProgress(0);
            (function tick() { var v = (performance.now() - t0) / (s.task * 1000); orb.setProgress(v); if (v < 1) later(tick, 60); })();
          }
          (s.open || []).forEach(function (w, i) { later(function () { layer.open(w); }, (s.dock ? 700 : 400) + i * 300); });
          bar.setText(s.text, true, function () { if (!s.task) set(s.end || 'ecoute'); });
          if (s.task) later(function () { orb.setProgress(null); set('ecoute'); }, s.task * 1000 + 400);
        }, t);
        step++;
        if (p.demo !== false) later(run, (s.duration || 8000) + t);
      }
      if (p.demo !== false) later(run, 400);
      return {
        el: root, orb: orb, transcript: bar, widgets: layer, backdrop: bg,
        setState: set, setDocked: setDocked, isDocked: function () { return docked; },
        setMode: setMode, setModel: setModel,
        stop: function () { timers.forEach(clearTimeout); timers = []; }
      };
    }
  };

  /* ---------- MobileScreen : la même interface, en vertical pour téléphone ---------- */
  var AGENDA_M = Object.assign({}, AGENDA, { height: 190 });
  var CARTE_M = Object.assign({}, CARTE, { autoFly: 1200 });
  var DEMO_MOBILE = [
    { think: 1.4, text: "Bonsoir. Voici votre journée de jeudi : trois rendez-vous, dont la revue produit à 14 h.", close: ['musique'], open: [AGENDA_M] },
    { think: 1.2, text: 'Vos dépenses de la semaine baissent de 12 % : 286 € au total.', close: ['agenda'], open: [DEPENSES, BUDGET] },
    { think: 1.2, text: 'Voici la photo du chalet que Clara vous a envoyée ce matin. Il y fait −2 °C.', dock: true, close: ['budget', 'depenses'], open: [METEO, PHOTO] },
    { think: 1.0, text: 'Je compile le rapport mensuel à partir de vos notes et de vos dépenses…', dock: false, close: ['photo', 'meteo'], task: 5, duration: 8500 },
    { think: 1.0, text: 'Rapport prêt. Voici le tableau de bord de la semaine.', dock: true, open: [METEO, DEPENSES, BUDGET, AGENDA_M], duration: 9000 },
    { think: 1.0, text: 'Le chalet est à Chamonix : 1 h 10 de route depuis Annecy.', dock: true, close: ['depenses', 'budget', 'meteo', 'agenda'], open: [CARTE_M, PHOTO], duration: 11000 },
    { think: 0.8, text: 'Je lance votre playlist « Nuit calme ».', open: [MUSIQUE], duration: 7000 },
    { text: 'Je range tout. La musique continue. Autre chose ?', dock: false, close: ['carte', 'photo'], end: 'repos' }
  ];
  var PHONE_TABS = [{ id: 'conversation', label: 'Conversation' }, { id: 'recherche', label: 'Recherche' }, { id: 'agenda', label: 'Agenda' }, { id: 'memoire', label: 'Mémoire' }];
  var MobileScreen = {
    mount: function (node, p) {
      p = p || {};
      var modes = p.modes || MODES, mode = p.mode || modes[0].id;
      var tabs = p.tabs || PHONE_TABS;
      var root = el('div', 'aluma-phone');
      function tab(t) { return '<button type="button" class="aluma-phone__tab" data-id="' + esc(t.id) + '" aria-label="' + esc(t.label) + '">' + icon(t.icon || t.id) + '<span>' + esc(t.label) + '</span></button>'; }
      root.innerHTML =
        '<div class="aluma-phone__bg"></div>' +
        '<header class="aluma-phone__head">' +
        '<span class="aluma-phone__brand"><span class="aluma-phone__logo">' + Logo.markup({ size: 30 }) + '</span><span class="aluma-phone__name">' + Logo.wordmark() + '</span></span>' +
        '<span class="aluma-phone__agent"><i></i>' + esc(p.agent || AGENT_NAME) + '</span>' +
        '<button type="button" class="aluma-phone__mode"><span class="aluma-screen__modeDot"></span><b class="aluma-phone__modeName"></b></button>' +
        '</header>' +
        '<div class="aluma-phone__top"></div>' +
        '<div class="aluma-phone__stage">' +
        '<div class="aluma-phone__orb" tabindex="0" role="button" aria-label="Ranger ou recentrer l’oiseau"></div>' +
        '<div class="aluma-phone__list"></div>' +
        '<div class="aluma-phone__carousel"></div>' +
        '</div>' +
        '<div class="aluma-phone__player"></div>' +
        '<div class="aluma-phone__hud"><span>MODÈLE · <b class="aluma-phone__model"></b></span><span>WIDGETS <b class="aluma-phone__count">00</b></span></div>' +
        '<nav class="aluma-phone__tabs" aria-label="Outils">' + tab(tabs[0]) + tab(tabs[1]) +
        '<button type="button" class="aluma-phone__mic" aria-label="Activer le micro">' + icon('micro', 26) + '</button>' +
        tab(tabs[2]) + tab(tabs[3]) + '</nav>';
      node.innerHTML = '';
      node.appendChild(root);
      root.setAttribute('data-mode', mode);

      var bar = TranscriptBar.mount(root.querySelector('.aluma-phone__top'), { text: '', state: '', typing: false, speaker: p.agent || AGENT_NAME });
      bar.el.classList.add('aluma-transcript--compact');
      var orbHost = root.querySelector('.aluma-phone__orb');
      var orb = VoiceOrb.mount(orbHost, { size: p.orbSize || 250, state: 'repos', label: 'Assistant ' + (p.agent || AGENT_NAME) });
      var bgEl = root.querySelector('.aluma-phone__bg');
      function orbCenter(rel) {
        var b = orb.el.getBoundingClientRect(), r = rel.getBoundingClientRect();
        return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2, r: b.width * 0.36 };
      }
      var bg = Backdrop.mount(bgEl, { style: p.backdrop || 'ville-mobile', level: orb.level, particles: 50, center: function () { return orbCenter(bgEl); } });

      // modèle et mode
      var modelEl = root.querySelector('.aluma-phone__model'), modeName = root.querySelector('.aluma-phone__modeName');
      function setModel(m) { modelEl.textContent = String(m).toUpperCase(); }
      function setMode(id) {
        mode = id; root.setAttribute('data-mode', id);
        var m = modes.filter(function (x) { return x.id === id; })[0];
        modeName.textContent = (m ? m.label : id).toUpperCase();
        if (p.onMode) p.onMode(id);
      }
      setModel(p.model || 'Qwen 3.5'); setMode(mode);
      root.querySelector('.aluma-phone__mode').addEventListener('click', function () {
        var i = modes.map(function (x) { return x.id; }).indexOf(mode);
        setMode(modes[(i + 1) % modes.length].id);
      });

      // widgets : carrousel horizontal sous l'oiseau ; liste verticale quand l'oiseau est rangé dans l'en-tête
      var carousel = root.querySelector('.aluma-phone__carousel'), list = root.querySelector('.aluma-phone__list'), player = root.querySelector('.aluma-phone__player');
      var open = {}, docked = false, countEl = root.querySelector('.aluma-phone__count');
      function count() { countEl.textContent = String(Object.keys(open).length).padStart(2, '0'); }
      var widgets = {
        open: function (spec) {
          var id = spec.id || ('w' + Math.random().toString(36).slice(2, 7));
          if (open[id]) widgets.close(id, true);
          var w = Widget.create(spec.type === 'music' ? Object.assign({ compact: true }, spec) : spec);
          (spec.type === 'music' ? player : docked || spec.type === 'map' ? list : carousel).appendChild(w);
          open[id] = w;
          w.querySelector('.aluma-widget__close').addEventListener('click', function () { widgets.close(id); });
          requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('is-open'); if (!docked) w.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); }); });
          count();
          return id;
        },
        close: function (id, instant) {
          var w = open[id]; if (!w) return;
          delete open[id]; count();
          w.classList.remove('is-open');
          setTimeout(function () { var b = w.querySelector('.aluma-widget__body'); if (b && b.view && b.view.destroy) b.view.destroy(); w.remove(); }, instant ? 0 : 450);
        },
        closeAll: function () { Object.keys(open).forEach(function (id) { widgets.close(id); }); },
        count: function () { return Object.keys(open).length; }
      };

      // l'oiseau se range à la place du logo dans l'en-tête
      var logoEl = root.querySelector('.aluma-phone__logo');
      function placeDock() {
        if (!docked) { orbHost.style.transform = ''; return; }
        var cur = orbHost.style.transform;
        orbHost.style.transition = 'none'; orbHost.style.transform = '';
        var o = orbHost.getBoundingClientRect(), t = logoEl.getBoundingClientRect();
        orbHost.style.transform = cur; orbHost.offsetWidth; orbHost.style.transition = '';
        var target = p.dockSize || 46, s = target / o.width;
        var tx = (t.left + t.width / 2) - (o.left + o.width / 2), ty = (t.top + t.height / 2) - (o.top + o.height / 2);
        orbHost.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
      }
      function setDocked(v) {
        docked = !!v;
        root.classList.toggle('is-docked', docked);
        Object.keys(open).forEach(function (id) { var w = open[id], ty = w.getAttribute('data-type'); if (ty !== 'map' && ty !== 'music') (docked ? list : carousel).appendChild(w); });
        placeDock();
      }
      if (typeof ResizeObserver === 'function') new ResizeObserver(function () { placeDock(); }).observe(root);
      orbHost.addEventListener('click', function () { setDocked(!docked); });
      orbHost.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDocked(!docked); } });

      // onglets et micro
      root.querySelector('.aluma-phone__tabs').addEventListener('click', function (e) {
        var b = e.target.closest('.aluma-phone__tab'); if (!b) return;
        root.querySelectorAll('.aluma-phone__tab').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      });
      var mic = root.querySelector('.aluma-phone__mic'), live = false;
      mic.addEventListener('click', function () {
        if (live) { orb.disconnect(); live = false; mic.classList.remove('is-live'); bar.setState(''); return; }
        orb.connectMic().then(function () { live = true; mic.classList.add('is-live'); bar.setState('Écoute'); })
          .catch(function () { orb.setState('ecoute'); bar.setState('Écoute'); mic.classList.add('is-live'); });
      });

      // démo
      var LABEL = { repos: '', ecoute: 'Écoute', reflexion: 'Réflexion', tache: 'Tâche en cours', reponse: 'Réponse' };
      function set(s) { orb.setState(s); bar.setState(LABEL[s]); }
      var script = p.script || DEMO_MOBILE, step = 0, timers = [];
      function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
      function run() {
        var s = script[step % script.length], t = 0;
        (s.close || []).forEach(function (id) { widgets.close(id); });
        if (s.dock != null && !s.dock) setDocked(false);
        if (s.think) { set('reflexion'); t += s.think * 1000; }
        later(function () {
          if (s.dock) setDocked(true);
          set(s.task ? 'tache' : 'reponse');
          if (s.task) {
            var t0 = performance.now();
            orb.setProgress(0);
            (function tick() { var v = (performance.now() - t0) / (s.task * 1000); orb.setProgress(v); if (v < 1) later(tick, 60); })();
            later(function () { orb.setProgress(null); set('ecoute'); }, s.task * 1000 + 400);
          }
          (s.open || []).forEach(function (w, i) { later(function () { widgets.open(w); }, (s.dock ? 700 : 400) + i * 300); });
          bar.setText(s.text, true, function () { if (!s.task) set(s.end || 'ecoute'); });
        }, t);
        step++;
        if (p.demo !== false) later(run, (s.duration || 7500) + t);
      }
      if (p.demo !== false) later(run, 400);
      return {
        el: root, orb: orb, transcript: bar, widgets: widgets, backdrop: bg,
        setState: set, setDocked: setDocked, isDocked: function () { return docked; }, setMode: setMode, setModel: setModel,
        stop: function () { timers.forEach(clearTimeout); timers = []; }
      };
    }
  };

  window.Aluma = {
    Logo: Logo, VoiceOrb: VoiceOrb, Backdrop: Backdrop, TranscriptBar: TranscriptBar, ToolRail: ToolRail,
    Widget: Widget, WidgetLayer: WidgetLayer, AssistantScreen: AssistantScreen, MobileScreen: MobileScreen, MapView: MapView, CoinFlip: CoinFlip, DocReader: DocReader, HomeView: HomeView, MusicPlayer: MusicPlayer, Weather: Weather, Clock: Clock, agentName: AGENT_NAME, MapStyle: MapStyle,
    birdMarkup: birdMarkup, sampleImage: SAMPLE_IMAGE
  };
})();
