window.ARENA_EXAMS = window.ARENA_EXAMS || [];
window.ARENA_EXAMS.push({
  roomId: String.raw`toan8-ck1-dang6`,
  roomName: String.raw`Đề cương Ôn tập Cuối kì I Toán 8 — Dạng 6: Một số bài toán nâng cao`,
  type: String.raw`public`,
  subject: String.raw`Toán`,
  grade: 8,
  durationMinutes: 90,
  questions: [
    {
      id: String.raw`B1`,
      type: String.raw`essay`,
      subject: String.raw`math`,
      section: String.raw`DẠNG 6: MỘT SỐ BÀI TOÁN NÂNG CAO`,
      weight: 3.0,
      q: String.raw`<b>Bài 6.1.</b><br>a) Tìm cặp số nguyên $(x;y)$ sao cho: $xy + 3x - 4y = 12$.<br>b) Tìm cặp số nguyên $(x;y)$ sao cho: $x^2 - 3xy + 2y^2 = 18$.<br>c) Tìm cặp số tự nhiên $(x;y)$ sao cho: $x^2 + 55 = 4y^2$.`,
      correct: String.raw`Giáo viên chấm`,
      explain: String.raw`a) $(x-4)(y+3)=0 \Rightarrow x = 4$ (với mọi $y \in \mathbb{Z}$) hoặc $y = -3$ (với mọi $x \in \mathbb{Z}$).<br>b) $(x-y)(x-2y)=18$. Xét $12$ cặp ước nguyên $(u;v)$ của $18$, giải $x-y=u, x-2y=v \Rightarrow y=u-v, x=2u-v$, thu được $12$ cặp nghiệm nguyên $(x;y) \in \{(-16;-17), (16;17), (-5;-7), (5;7), (0;-3), (0;3), (9;3), (-9;-3), (16;7), (-16;-7), (35;17), (-35;-17)\}$.<br>c) $(2y-x)(2y+x) = 55$. Vì $x, y \in \mathbb{N}$ nên $2y+x \ge 2y-x > 0$.<br>- TH1: $2y-x=1, 2y+x=55 \Rightarrow y=14, x=27$.<br>- TH2: $2y-x=5, 2y+x=11 \Rightarrow y=4, x=3$.<br>Vậy $(x;y) \in \{(27;14); (3;4)\}$.`
    },
    {
      id: String.raw`B2`,
      type: String.raw`essay`,
      subject: String.raw`math`,
      section: String.raw`DẠNG 6: MỘT SỐ BÀI TOÁN NÂNG CAO`,
      weight: 4.0,
      q: String.raw`<b>Bài 6.2. Tìm giá trị nhỏ nhất (hoặc lớn nhất) của các biểu thức sau:</b><br>a) $A = x^2 - 6x + 13$ &nbsp;&nbsp;&nbsp; b) $B = 2x^2 + 16x - 17$ &nbsp;&nbsp;&nbsp; c) $C = 4x - x^2$<br>d) $D = x^2 + 4xy + 5y^2 - 6y + 17$ &nbsp;&nbsp;&nbsp; e) $E = (x-1)(x+2)(x+3)(x+6)$<br>f) $F = \dfrac{5}{x^2-4x+6}$ &nbsp;&nbsp;&nbsp; g) $G = \dfrac{4x+3}{x^2+1}$ &nbsp;&nbsp;&nbsp; h) $H = \dfrac{x^2-x+1}{x^2+x+1}$<br>i) $P = 4x^2 + 2y^2 - 4xy - 4x - 8y + 2050$ &nbsp;&nbsp;&nbsp; k) $Q = 2x^2 + y^2 + 2xy + 2x - 2y + 2028$`,
      correct: String.raw`Giáo viên chấm`,
      explain: String.raw`a) $A = (x-3)^2 + 4 \ge 4 \Rightarrow \min A = 4$ tại $x=3$.<br>b) $B = 2(x+4)^2 - 49 \ge -49 \Rightarrow \min B = -49$ tại $x=-4$.<br>c) $C = 4 - (x-2)^2 \le 4 \Rightarrow \max C = 4$ tại $x=2$.<br>d) $D = (x+2y)^2 + (y-3)^2 + 8 \ge 8 \Rightarrow \min D = 8$ tại $x=-6, y=3$.<br>e) $E = (x^2+5x-6)(x^2+5x+6) = (x^2+5x)^2 - 36 \ge -36 \Rightarrow \min E = -36$ tại $x=0$ hoặc $x=-5$.<br>f) $x^2-4x+6 = (x-2)^2+2 \ge 2 \Rightarrow \max F = \dfrac{5}{2}$ tại $x=2$.<br>g) $G = 4 - \dfrac{(2x-1)^2}{x^2+1} \le 4 \Rightarrow \max G = 4$ tại $x=\dfrac{1}{2}$; $G = -1 + \dfrac{(x+2)^2}{x^2+1} \ge -1 \Rightarrow \min G = -1$ tại $x=-2$.<br>h) $H = \dfrac{1}{3} + \dfrac{2(x-1)^2}{3(x^2+x+1)} \ge \dfrac{1}{3} \Rightarrow \min H = \dfrac{1}{3}$ tại $x=1$; $H = 3 - \dfrac{2(x+1)^2}{x^2+x+1} \le 3 \Rightarrow \max H = 3$ tại $x=-1$.<br>i) $P = (2x-y-1)^2 + (y-5)^2 + 2024 \ge 2024 \Rightarrow \min P = 2024$ tại $x=3, y=5$.<br>k) $Q = (x+y-1)^2 + (x+2)^2 + 2023 \ge 2023 \Rightarrow \min Q = 2023$ tại $x=-2, y=3$.`
    },
    {
      id: String.raw`B3`,
      type: String.raw`essay`,
      subject: String.raw`math`,
      section: String.raw`DẠNG 6: MỘT SỐ BÀI TOÁN NÂNG CAO`,
      weight: 3.0,
      q: String.raw`<b>Bài 6.3.</b><br>a) Cho $a^3+b^3+c^3 = 3abc$ và $a+b+c \ne 0$. Tính giá trị của biểu thức: $N = \dfrac{a^2+b^2+c^2}{(a+b+c)^2}$.<br>b) Cho $a+b+c=0$ và $a, b, c \ne 0$. Rút gọn: $A = \dfrac{ab}{a^2+b^2-c^2} + \dfrac{bc}{b^2+c^2-a^2} + \dfrac{ac}{c^2+a^2-b^2}$.<br>c) Cho $3$ số $a, b, c$ thỏa mãn đồng thời: $a+b+c=6$ và $a^2+b^2+c^2=12$. Tính giá trị của biểu thức: $P = (a-3)^{2023} + (b-3)^{2023} + (c-3)^{2023}$.`,
      correct: String.raw`Giáo viên chấm`,
      explain: String.raw`a) $a^3+b^3+c^3-3abc = \dfrac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2] = 0$. Vì $a+b+c \ne 0 \Rightarrow a=b=c \Rightarrow N = \dfrac{3a^2}{(3a)^2} = \dfrac{1}{3}$.<br>b) Vì $a+b=-c \Rightarrow a^2+b^2-c^2 = a^2+b^2-(a+b)^2 = -2ab$. Tương tự cho hai mẫu còn lại $\Rightarrow A = \dfrac{ab}{-2ab} + \dfrac{bc}{-2bc} + \dfrac{ac}{-2ac} = -\dfrac{3}{2}$.<br>c) Ta có $3(a^2+b^2+c^2) - (a+b+c)^2 = 3\cdot 12 - 6^2 = 0 \Leftrightarrow (a-b)^2+(b-c)^2+(c-a)^2 = 0 \Rightarrow a=b=c=2$.<br>Suy ra $P = (-1)^{2023} + (-1)^{2023} + (-1)^{2023} = -3$.`
    }
  ]
});
