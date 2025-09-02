<script lang="ts">
export default {
  name: 'LoginPage',
}
</script>
<template>
  <div className="min-h-screen bg-[#eff3f4] flex items-center justify-center px-4">
    <div className="w-full max-w-sm bg-white rounded-xl shadow-md p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-800">WMS</h1>
        <p className="text-gray-500 text-sm">Login to your account</p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1"> Email </label>
          <input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1"> Password </label>
          <input
            type="password"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="form-checkbox" />
            <span className="text-gray-600">Remember me</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-[#5cbf7f] hover:bg-[#6fd588] text-white font-medium py-2 px-4 rounded-md transition duration-150"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>
