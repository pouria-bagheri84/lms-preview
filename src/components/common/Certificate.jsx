export const generateCertificate = (userName, course) => {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 636; 
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 900, 636);

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 20;
  ctx.strokeRect(10, 10, 880, 616);

  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 2;
  ctx.strokeRect(50, 50, 800, 536);

  ctx.font = 'bold 52px mikhak';
  ctx.fillStyle = '#1e40af';
  ctx.textAlign = 'center';
  ctx.fillText('گواهی تکمیل دوره', 450, 140);

  ctx.font = '32px mikhak';
  ctx.fillStyle = '#374151';
  ctx.fillText('این گواهی به پاس تلاش و تکمیل موفق دوره', 450, 200);

  ctx.font = 'bold 40px mikhak';
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText(`"${course.title}"`, 450, 270);

  ctx.font = '28px mikhak';
  ctx.fillStyle = '#374151';
  ctx.fillText('اعطا می‌گردد به:', 450, 330);

  ctx.font = 'bold 48px mikhak';
  ctx.fillStyle = '#1f2937';
  ctx.fillText(userName || 'کاربر گرامی', 450, 390);

  ctx.font = '24px mikhak';
  ctx.fillStyle = '#6b7280';
  ctx.fillText(`تاریخ: ${new Date().toLocaleDateString('fa-IR')}`, 450, 460);

  ctx.font = 'italic 20px mikhak';
  ctx.fillStyle = '#9ca3af';
  ctx.fillText('LearnPath LMS', 750, 560);

  const trophy = new Image();
  trophy.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmYmJmMjQiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgN2g0Yy4zIDAgLjUtLjIgLjUtLjV2LTMuNWMwLS4zLS4yLS41LS41LS41aC00Yy0uMyAwLS41LjItLjUuNXYzLjVjMCAuMy4yLjUuNS41aDR6Ij48L3BhdGg+PHBhdGggZD0iTTE2IDd2MTRjMC41IDAgMS0uMiAxLS41djBjMC0uMy0uMi0uNS0uNS0uNWgtNGMtLjMgMC0uNS4yLS41LjV2MGMwIC4zLjUuNSAxIC41djB6Ij48L3BhdGg+PHBhdGggZD0iTTQgN2g0Yy4zIDAgLjUtLjIgLjUtLjV2LTMuNWMwLS4zLS4yLS41LS41LS41aC00Yy0uMyAwLS41LjItLjUuNXYzLjVjMCAuMy4yLjUuNS41aDR6Ij48L3BhdGg+PHBhdGggZD0iTTQgN3YxNGMwLjUgMCAxLS4yIDEtLjV2MGMwLS4zLS4yLS41LS41LS41aC00Yy0uMyAwLS41LjItLjUuNXYwYzAgLjMuNS41IDEgLjV2MHoiPjwvcGF0aD48L3N2Zz4=';
  trophy.onload = () => ctx.drawImage(trophy, 410, 470, 60, 60);

  const link = document.createElement('a');
  link.download = `گواهی-${course.title.replace(/\s+/g, '-')}-${userName || 'کاربر'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
};