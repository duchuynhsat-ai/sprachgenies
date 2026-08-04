import Button from "../shared/Button";
import Section from "../shared/Section";

export default function Hero() {
  return (
    <Section className="pt-40">

      <div className="mx-auto max-w-4xl text-center">

        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">
          SPRACHGENIES METHOD
        </p>

        <h1 className="text-6xl font-extrabold leading-tight">

          Học tiếng Đức

          <br />

          thông minh hơn.

        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-xl text-gray-600">

          SprachGenies giúp bạn học tiếng Đức bằng hệ thống,
          không phải học thuộc lòng.

        </p>

        <div className="mt-12 flex justify-center gap-6">

          <Button href="/courses">

            🚀 Bắt đầu học

          </Button>

          <Button
            href="/library"
            variant="secondary"
          >

            📚 Thư viện

          </Button>

        </div>

      </div>

    </Section>
  );
}