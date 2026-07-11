import React, { useState } from 'react';
import { Calendar, DollarSign, CheckCircle, Plus, Trash2, Heart, Award, Sparkles } from 'lucide-react';

export default function OshikatsuApp() {
  // サンプルデータ
  const [events, setEvents] = useState([
    {
      id: 1,
      title: '夏のドームツアー 参戦！',
      date: '2026-08-15',
      budget: 50000,
      expenses: [
        { id: 101, name: 'チケット代', amount: 13000 },
        { id: 102, name: '公式グッズ（うちわ・アクスタ）', amount: 8500 },
        { id: 103, name: '遠征交通費（新幹線往復）', amount: 14000 }
      ],
      todos: [
        { id: 201, text: 'チケットFC先行申し込み', done: true },
        { id: 202, text: 'ホテル・新幹線の予約', done: true },
        { id: 203, text: '参戦服とヘアメの準備', done: false },
        { id: 204, text: '応援うちわの作成', done: false }
      ]
    }
  ]);

  const [activeEventId, setActiveEventId] = useState(1);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventBudget, setNewEventBudget] = useState('');

  const [newExpenseName, setNewExpenseName] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');

  const [newTodoText, setNewTodoText] = useState('');

  const activeEvent = events.find(e => e.id === activeEventId) || events[0];

  // イベント追加
  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newEventTitle) return;
    const newEvent = {
      id: Date.now(),
      title: newEventTitle,
      date: newEventDate || '日程未定',
      budget: Number(newEventBudget) || 0,
      expenses: [],
      todos: []
    };
    setEvents([...events, newEvent]);
    setActiveEventId(newEvent.id);
    setNewEventTitle('');
    setNewEventDate('');
    setNewEventBudget('');
  };

  // 支出追加
  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newExpenseName || !newExpenseAmount) return;
    const updatedEvents = events.map(evt => {
      if (evt.id === activeEventId) {
        return {
          ...evt,
          expenses: [...evt.expenses, { id: Date.now(), name: newExpenseName, amount: Number(newExpenseAmount) }]
        };
      }
      return evt;
    });
    setEvents(updatedEvents);
    setNewExpenseName('');
    setNewExpenseAmount('');
  };

  // TODOトグル
  const handleToggleTodo = (todoId) => {
    const updatedEvents = events.map(evt => {
      if (evt.id === activeEventId) {
        return {
          ...evt,
          todos: evt.todos.map(t => t.id === todoId ? { ...t, done: !t.done } : t)
        };
      }
      return evt;
    });
    setEvents(updatedEvents);
  };

  // TODO追加
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodoText) return;
    const updatedEvents = events.map(evt => {
      if (evt.id === activeEventId) {
        return {
          ...evt,
          todos: [...evt.todos, { id: Date.now(), text: newTodoText, done: false }]
        };
      }
      return evt;
    });
    setEvents(updatedEvents);
    setNewTodoText('');
  };

  // 計算
  const totalExpenses = activeEvent?.expenses.reduce((sum, item) => sum + item.amount, 0) || 0;
  const budgetLeft = (activeEvent?.budget || 0) - totalExpenses;
  const progressPercent = activeEvent?.budget ? Math.min(100, (totalExpenses / activeEvent.budget) * 100) : 0;

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-12 font-sans text-gray-800 antialiased selection:bg-pink-200">
      {/* ヘッダー */}
      <header className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white p-5 rounded-b-3xl shadow-md text-center sticky top-0 z-10">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Heart className="w-6 h-6 fill-white animate-pulse" />
          <h1 className="text-xl font-black tracking-wider">Oshi-Plan / 推しマネ</h1>
          <Sparkles className="w-5 h-5 text-yellow-300" />
        </div>
        <p className="text-xs text-pink-100 font-medium">推し活の予算とスケジュールを完璧管理</p>
      </header>

      <div className="p-4 space-y-5">
        {/* イベント切り替え / 追加 */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ターゲットイベント</label>
          <select
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 mb-3 text-sm"
            value={activeEventId}
            onChange={(e) => setActiveEventId(Number(e.target.value))}
          >
            {events.map(evt => (
              <option key={evt.id} value={evt.id}>{evt.title} ({evt.date})</option>
            ))}
          </select>

          {/* 簡易イベント追加フォーム */}
          <form onSubmit={handleAddEvent} className="border-t border-dashed border-gray-100 pt-3 space-y-2">
            <input
              type="text"
              placeholder="新しいイベント名（例：冬ライブ）"
              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-pink-400"
              value={newEventTitle}
              onChange={(e) => setNewEventTitle(e.target.value)}
            />
            <div className="flex gap-2">
              <input
                type="date"
                className="w-1/2 px-3 py-2 text-xs border border-gray-200 rounded-lg text-gray-500"
                value={newEventDate}
                onChange={(e) => setNewEventDate(e.target.value)}
              />
              <input
                type="number"
                placeholder="総予算 (円)"
                className="w-1/2 px-3 py-2 text-xs border border-gray-200 rounded-lg"
                value={newEventBudget}
                onChange={(e) => setNewEventBudget(e.target.value)}
              />
            </div>
            <button type="submit" className="w-full py-2 bg-gray-800 text-white font-bold rounded-lg text-xs hover:bg-gray-700 transition flex items-center justify-center gap-1">
              <Plus className="w-3.5 h-3.5" /> イベントを追加
            </button>
          </form>
        </div>

        {activeEvent && (
          <>
            {/* マネーダッシュボード */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 to-purple-400"></div>
              <h2 className="text-base font-extrabold text-gray-800 mb-4 flex items-center gap-1.5">
                <DollarSign className="w-5 h-5 text-pink-500" /> 予算スクリーニング
              </h2>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 p-3 rounded-xl">
                  <span className="text-xs text-gray-400 font-bold block mb-1">設定した総予算</span>
                  <span className="text-lg font-black text-gray-700">￥{activeEvent.budget.toLocaleString()}</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl">
                  <span className="text-xs text-gray-400 font-bold block mb-1">現在の支出合計</span>
                  <span className={`text-lg font-black ${totalExpenses > activeEvent.budget ? 'text-red-500' : 'text-purple-600'}`}>
                    ￥{totalExpenses.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* 進捗バー */}
              <div className="mb-3">
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                  <span>予算消費率</span>
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${progressPercent > 100 ? 'bg-red-500' : 'bg-gradient-to-r from-pink-400 to-purple-500'}`}
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="text-center pt-2 border-t border-gray-50">
                <p className="text-xs font-bold text-gray-500">
                  残りの自由に使えるお金: {' '}
                  <span className={`text-sm font-black ${budgetLeft < 0 ? 'text-red-500' : 'text-green-600'}`}>
                    {budgetLeft >= 0 ? `￥${budgetLeft.toLocaleString()}` : `予算オーバー ￥${Math.abs(budgetLeft).toLocaleString()}`}
                  </span>
                </p>
              </div>
            </div>

            {/* 支出明細 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-base font-extrabold text-gray-800 mb-3 flex items-center gap-1.5">
                <Award className="w-5 h-5 text-purple-500" /> 支出の内訳
              </h2>

              <ul className="space-y-2 mb-4 max-h-40 overflow-y-auto pr-1">
                {activeEvent.expenses.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">まだ支出が登録されていません</p>
                ) : (
                  activeEvent.expenses.map(item => (
                    <li key={item.id} className="flex justify-between items-center text-xs bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                      <span className="font-medium text-gray-600">{item.name}</span>
                      <span className="font-bold text-gray-800">￥{item.amount.toLocaleString()}</span>
                    </li>
                  ))
                )}
              </ul>

              <form onSubmit={handleAddExpense} className="flex gap-2">
                <input
                  type="text"
                  placeholder="品名 (例: アクスタ)"
                  className="w-1/2 px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400"
                  value={newExpenseName}
                  onChange={(e) => setNewExpenseName(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="金額"
                  className="w-1/3 px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400"
                  value={newExpenseAmount}
                  onChange={(e) => setNewExpenseAmount(e.target.value)}
                />
                <button type="submit" className="w-1/6 py-2 bg-purple-600 text-white font-bold rounded-lg text-xs hover:bg-purple-700 transition flex items-center justify-center">
                  加算
                </button>
              </form>
            </div>

            {/* スケジュール・TODO */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-base font-extrabold text-gray-800 mb-3 flex items-center gap-1.5">
                <CheckCircle className="w-5 h-5 text-indigo-500" /> ミッション（準備タスク）
              </h2>

              <ul className="space-y-2 mb-4">
                {activeEvent.todos.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">タスクはすべてクリア、または未登録です</p>
                ) : (
                  activeEvent.todos.map(todo => (
                    <li
                      key={todo.id}
                      onClick={() => handleToggleTodo(todo.id)}
                      className={`flex items-center gap-3 p-2.5 rounded-lg text-xs font-medium cursor-pointer transition select-none ${todo.done ? 'bg-green-50 text-gray-400 border border-green-100' : 'bg-gray-50 text-gray-700 border border-gray-100 hover:bg-gray-100'}`}
                    >
                      <input
                        type="checkbox"
                        checked={todo.done}
                        readOnly
                        className="rounded text-indigo-600 focus:ring-indigo-400 w-3.5 h-3.5"
                      />
                      <span className={todo.done ? 'line-through' : ''}>{todo.text}</span>
                    </li>
                  ))
                )}
              </ul>

              <form onSubmit={handleAddTodo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="新しく準備することを追加..."
                  className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-400"
                  value={newTodoText}
                  onChange={(e) => setNewTodoText(e.target.value)}
                />
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 transition">
                  追加
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
