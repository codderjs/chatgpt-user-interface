import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"; // Dark theme
import remarkGfm from "remark-gfm"; // Enables tables, strikethrough, etc.


export default function ReactMarkDownSection({ response }) {
    return (
        <section className="bg-[#090d11] p-4 sm:p-6 space-y-4 w-full rounded-xl shadow-lg shadow-black/20">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">
                Instructor's Response
            </h2>

            <div
                className="custom-scrollbar border border-gray-900 rounded-lg p-3 sm:p-4 bg-transparent
          text-white text-sm sm:text-base select-text
          whitespace-pre-wrap overflow-auto max-h-[400px]"
            >
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]} // Needed for tables
                    components={{
                        h1: ({ node, ...props }) => (
                            <h1 className="text-2xl font-bold text-white my-2" {...props} />
                        ),
                        h2: ({ node, ...props }) => (
                            <h2 className="text-xl font-bold text-white my-2" {...props} />
                        ),
                        code({ inline, className, children, ...props }) {
                            const match = /language-(\w+)/.exec(className || "");
                            return !inline && match ? (
                                <SyntaxHighlighter
                                    style={oneDark}
                                    language={match[1]}
                                    PreTag="div"
                                    className="rounded-lg"
                                    {...props}
                                >
                                    {String(children).replace(/\n$/, "")}
                                </SyntaxHighlighter>
                            ) : (
                                <code className="bg-gray-800 px-1 py-0.5 rounded text-green-400" {...props}>
                                    {children}
                                </code>
                            );
                        },
                    }}
                >
                    {String(response || "No response yet...")}
                </ReactMarkdown>
            </div>
        </section>
    );
}


